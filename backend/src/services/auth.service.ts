import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import { UserRole, UserStatus } from '@prisma/client';
import prisma from '../config/database';
import { config } from '../config';
import { JwtPayload, ROLE_PERMISSIONS } from '../types';
import { TwoFactorService } from './twoFactor.service';
import { ActivityLogService } from './activityLog.service';

export class AuthService {
  /**
   * Register a new user account.
   */
  static async register(data: {
    name: string;
    email: string;
    phone?: string;
    password: string;
    role?: UserRole;
  }) {
    const existingUser = await prisma.user.findUnique({
      where: { email: data.email },
    });

    if (existingUser) {
      throw new Error('User with this email already exists');
    }

    const passwordHash = await bcrypt.hash(data.password, config.security.bcryptSaltRounds);

    const user = await prisma.user.create({
      data: {
        name: data.name,
        email: data.email,
        phone: data.phone,
        passwordHash,
        role: data.role || UserRole.SALES_AGENT,
        status: UserStatus.ACTIVE,
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        status: true,
        twoFactorEnabled: true,
        createdAt: true,
      },
    });

    return user;
  }

  /**
   * Step 1 of login: Verify email and password.
   * If 2FA is enabled, return a temporary token for OTP verification.
   * If 2FA is not enabled, return full access tokens.
   */
  static async login(
    email: string,
    password: string,
    ipAddress?: string,
    userAgent?: string,
    deviceId?: string
  ) {
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      throw new Error('Invalid email or password');
    }

    // Check if account is locked
    if (user.status === UserStatus.LOCKED) {
      if (user.lockedUntil && user.lockedUntil > new Date()) {
        const minutesRemaining = Math.ceil(
          (user.lockedUntil.getTime() - Date.now()) / 60000
        );
        throw new Error(
          `Account is locked. Try again in ${minutesRemaining} minutes`
        );
      }
      // Unlock if lockout period has passed
      await prisma.user.update({
        where: { id: user.id },
        data: {
          status: UserStatus.ACTIVE,
          failedLoginAttempts: 0,
          lockedUntil: null,
        },
      });
    }

    if (user.status === UserStatus.SUSPENDED) {
      throw new Error('Account has been suspended. Contact your administrator');
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);

    if (!isPasswordValid) {
      // Increment failed login attempts
      const newFailedAttempts = user.failedLoginAttempts + 1;
      const updateData: Record<string, unknown> = {
        failedLoginAttempts: newFailedAttempts,
      };

      // Lock account after max failed attempts
      if (newFailedAttempts >= config.security.maxFailedLoginAttempts) {
        updateData.status = UserStatus.LOCKED;
        updateData.lockedUntil = new Date(
          Date.now() + config.security.lockoutDurationMinutes * 60000
        );

        // Create security alert
        await prisma.securityAlert.create({
          data: {
            userId: user.id,
            alertType: 'ACCOUNT_LOCKED',
            severity: 'HIGH',
            message: `Account locked after ${newFailedAttempts} failed login attempts`,
            metadata: { ipAddress, userAgent },
          },
        });
      }

      await prisma.user.update({
        where: { id: user.id },
        data: updateData,
      });

      await ActivityLogService.log({
        userId: user.id,
        action: 'LOGIN_FAILED',
        details: `Failed login attempt (${newFailedAttempts})`,
        ipAddress,
        userAgent,
        deviceId,
      });

      throw new Error('Invalid email or password');
    }

    // Reset failed login attempts on successful password verification
    await prisma.user.update({
      where: { id: user.id },
      data: {
        failedLoginAttempts: 0,
        lockedUntil: null,
        lastLoginIp: ipAddress,
      },
    });

    // Check for new device login
    if (deviceId && !user.registeredDevices.includes(deviceId)) {
      await prisma.securityAlert.create({
        data: {
          userId: user.id,
          alertType: 'NEW_DEVICE_LOGIN',
          severity: 'MEDIUM',
          message: `Login from unregistered device`,
          metadata: { ipAddress, userAgent, deviceId },
        },
      });
    }

    // If 2FA is enabled, return a temporary token
    if (user.twoFactorEnabled) {
      const tempToken = jwt.sign(
        { userId: user.id, purpose: '2fa-verification' },
        config.jwt.secret,
        { expiresIn: '5m' }
      );

      await ActivityLogService.log({
        userId: user.id,
        action: 'LOGIN_PASSWORD_VERIFIED',
        details: '2FA verification pending',
        ipAddress,
        userAgent,
        deviceId,
      });

      return {
        requires2FA: true,
        tempToken,
        method: user.twoFactorMethod,
      };
    }

    // No 2FA: create session and return tokens
    return this.createSession(user.id, user.email, user.role, ipAddress, userAgent, deviceId);
  }

  /**
   * Step 2 of login: Verify OTP code for 2FA.
   */
  static async verifyOtp(
    tempToken: string,
    otpCode: string,
    ipAddress?: string,
    userAgent?: string,
    deviceId?: string
  ) {
    // Verify temporary token
    let decoded: { userId: string; purpose: string };
    try {
      decoded = jwt.verify(tempToken, config.jwt.secret) as { userId: string; purpose: string };
    } catch {
      throw new Error('Invalid or expired verification token');
    }

    if (decoded.purpose !== '2fa-verification') {
      throw new Error('Invalid token purpose');
    }

    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
    });

    if (!user || !user.twoFactorSecret) {
      throw new Error('User not found or 2FA not configured');
    }

    // Try TOTP verification first
    const isValid = TwoFactorService.verifyToken(user.twoFactorSecret, otpCode);

    if (!isValid) {
      // Try backup codes
      const backupResult = TwoFactorService.verifyBackupCode(otpCode, user.backupCodes);

      if (!backupResult.valid) {
        await ActivityLogService.log({
          userId: user.id,
          action: 'OTP_VERIFICATION_FAILED',
          details: 'Invalid OTP code provided',
          ipAddress,
          userAgent,
          deviceId,
        });

        throw new Error('Invalid OTP code');
      }

      // Remove used backup code
      const updatedCodes = [...user.backupCodes];
      updatedCodes.splice(backupResult.index, 1);
      await prisma.user.update({
        where: { id: user.id },
        data: { backupCodes: updatedCodes },
      });

      await ActivityLogService.log({
        userId: user.id,
        action: 'BACKUP_CODE_USED',
        details: `Backup code used. ${updatedCodes.length} remaining`,
        ipAddress,
        userAgent,
        deviceId,
      });
    }

    // OTP verified — create full session
    return this.createSession(user.id, user.email, user.role, ipAddress, userAgent, deviceId);
  }

  /**
   * Set up 2FA for a user account.
   */
  static async setup2FA(userId: string, method: string = 'authenticator') {
    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      throw new Error('User not found');
    }

    if (user.twoFactorEnabled) {
      throw new Error('2FA is already enabled');
    }

    const secret = TwoFactorService.generateSecret(user.email);
    const qrCodeUrl = await TwoFactorService.generateQRCode(secret.otpauth_url || '');

    // Store secret temporarily (not yet enabled until verified)
    await prisma.user.update({
      where: { id: userId },
      data: {
        twoFactorSecret: secret.base32,
        twoFactorMethod: method,
      },
    });

    return {
      secret: secret.base32,
      qrCode: qrCodeUrl,
      otpauthUrl: secret.otpauth_url,
    };
  }

  /**
   * Verify and enable 2FA after user confirms with a valid code.
   */
  static async verify2FASetup(userId: string, otpCode: string) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user || !user.twoFactorSecret) {
      throw new Error('2FA setup not initiated');
    }

    const isValid = TwoFactorService.verifyToken(user.twoFactorSecret, otpCode);

    if (!isValid) {
      throw new Error('Invalid OTP code. Please try again');
    }

    // Generate backup codes
    const backupCodes = TwoFactorService.generateBackupCodes();
    const hashedCodes = backupCodes.map((code) => TwoFactorService.hashBackupCode(code));

    await prisma.user.update({
      where: { id: userId },
      data: {
        twoFactorEnabled: true,
        backupCodes: hashedCodes,
      },
    });

    await ActivityLogService.log({
      userId,
      action: '2FA_ENABLED',
      details: `2FA enabled using ${user.twoFactorMethod}`,
    });

    return {
      enabled: true,
      backupCodes, // Return plain-text codes only once for user to save
    };
  }

  /**
   * Disable 2FA for a user account.
   */
  static async disable2FA(userId: string, otpCode: string) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user || !user.twoFactorEnabled) {
      throw new Error('2FA is not enabled');
    }

    // Verify OTP before disabling
    const isValid = TwoFactorService.verifyToken(user.twoFactorSecret!, otpCode);
    if (!isValid) {
      throw new Error('Invalid OTP code');
    }

    await prisma.user.update({
      where: { id: userId },
      data: {
        twoFactorEnabled: false,
        twoFactorSecret: null,
        twoFactorMethod: null,
        backupCodes: [],
      },
    });

    await ActivityLogService.log({
      userId,
      action: '2FA_DISABLED',
      details: '2FA has been disabled',
    });

    return { disabled: true };
  }

  /**
   * Create a new authenticated session with JWT tokens.
   */
  private static async createSession(
    userId: string,
    email: string,
    role: UserRole,
    ipAddress?: string,
    userAgent?: string,
    deviceId?: string
  ) {
    const sessionId = uuidv4();

    const payload: JwtPayload = {
      userId,
      email,
      role,
      sessionId,
      twoFactorVerified: true,
    };

    const accessToken = jwt.sign(payload, config.jwt.secret, {
      expiresIn: config.jwt.expiresIn as string,
    });

    const refreshToken = jwt.sign(
      { userId, sessionId, type: 'refresh' },
      config.jwt.secret,
      { expiresIn: config.jwt.refreshExpiresIn as string }
    );

    const expiresAt = new Date(
      Date.now() + config.session.timeoutMinutes * 60000
    );

    // Store session
    await prisma.session.create({
      data: {
        id: sessionId,
        userId,
        token: accessToken,
        refreshToken,
        ipAddress,
        userAgent,
        deviceId,
        expiresAt,
      },
    });

    // Update last login
    await prisma.user.update({
      where: { id: userId },
      data: {
        lastLoginAt: new Date(),
        lastLoginIp: ipAddress,
      },
    });

    await ActivityLogService.log({
      userId,
      action: 'LOGIN_SUCCESS',
      details: 'User logged in successfully',
      ipAddress,
      userAgent,
      deviceId,
    });

    const permissions = ROLE_PERMISSIONS[role];

    return {
      requires2FA: false,
      accessToken,
      refreshToken,
      expiresAt,
      user: { userId, email, role, permissions },
    };
  }

  /**
   * Refresh an access token using a valid refresh token.
   */
  static async refreshToken(refreshToken: string) {
    let decoded: { userId: string; sessionId: string; type: string };
    try {
      decoded = jwt.verify(refreshToken, config.jwt.secret) as {
        userId: string;
        sessionId: string;
        type: string;
      };
    } catch {
      throw new Error('Invalid or expired refresh token');
    }

    if (decoded.type !== 'refresh') {
      throw new Error('Invalid token type');
    }

    const session = await prisma.session.findUnique({
      where: { id: decoded.sessionId },
      include: { user: true },
    });

    if (!session || !session.isActive) {
      throw new Error('Session not found or expired');
    }

    const payload: JwtPayload = {
      userId: session.user.id,
      email: session.user.email,
      role: session.user.role,
      sessionId: session.id,
      twoFactorVerified: true,
    };

    const newAccessToken = jwt.sign(payload, config.jwt.secret, {
      expiresIn: config.jwt.expiresIn as string,
    });

    const newExpiresAt = new Date(
      Date.now() + config.session.timeoutMinutes * 60000
    );

    await prisma.session.update({
      where: { id: session.id },
      data: {
        token: newAccessToken,
        expiresAt: newExpiresAt,
      },
    });

    return {
      accessToken: newAccessToken,
      expiresAt: newExpiresAt,
    };
  }

  /**
   * Logout: invalidate the current session.
   */
  static async logout(sessionId: string, userId: string) {
    await prisma.session.update({
      where: { id: sessionId },
      data: { isActive: false },
    });

    await ActivityLogService.log({
      userId,
      action: 'LOGOUT',
      details: 'User logged out',
    });

    return { success: true };
  }
}
