import { Request, Response } from 'express';
import { z } from 'zod';
import { AuthService } from '../services/auth.service';

// Validation schemas
const registerSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  phone: z.string().optional(),
  password: z.string().min(8).max(128),
  role: z.enum(['SUPER_ADMIN', 'ADMIN', 'SALES_MANAGER', 'SALES_AGENT', 'FINANCE', 'AUDITOR']).optional(),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
  deviceId: z.string().optional(),
});

const verifyOtpSchema = z.object({
  tempToken: z.string(),
  otpCode: z.string().min(6).max(10),
});

const setup2FASchema = z.object({
  method: z.enum(['authenticator', 'sms', 'email']).default('authenticator'),
});

const verify2FASetupSchema = z.object({
  otpCode: z.string().length(6),
});

const disable2FASchema = z.object({
  otpCode: z.string().min(6).max(10),
});

const refreshTokenSchema = z.object({
  refreshToken: z.string(),
});

export class AuthController {
  /**
   * POST /api/auth/register
   * Register a new user account.
   */
  static async register(req: Request, res: Response): Promise<void> {
    try {
      const data = registerSchema.parse(req.body);
      const user = await AuthService.register(data);
      res.status(201).json({
        message: 'User registered successfully',
        user,
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: 'Validation failed', details: error.errors });
        return;
      }
      const message = error instanceof Error ? error.message : 'Registration failed';
      res.status(400).json({ error: message });
    }
  }

  /**
   * POST /api/auth/login
   * Step 1: Authenticate with email and password.
   * Returns either full tokens (no 2FA) or a temp token (2FA required).
   */
  static async login(req: Request, res: Response): Promise<void> {
    try {
      const data = loginSchema.parse(req.body);
      const ipAddress = req.ip || req.socket.remoteAddress;
      const userAgent = req.headers['user-agent'];

      const result = await AuthService.login(
        data.email,
        data.password,
        ipAddress,
        userAgent,
        data.deviceId
      );

      if (result.requires2FA) {
        res.status(200).json({
          message: 'Password verified. OTP verification required.',
          requires2FA: true,
          tempToken: result.tempToken,
          method: result.method,
        });
        return;
      }

      res.status(200).json({
        message: 'Login successful',
        ...result,
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: 'Validation failed', details: error.errors });
        return;
      }
      const message = error instanceof Error ? error.message : 'Login failed';
      res.status(401).json({ error: message });
    }
  }

  /**
   * POST /api/auth/verify-otp
   * Step 2: Verify OTP code for 2FA login.
   */
  static async verifyOtp(req: Request, res: Response): Promise<void> {
    try {
      const data = verifyOtpSchema.parse(req.body);
      const ipAddress = req.ip || req.socket.remoteAddress;
      const userAgent = req.headers['user-agent'];

      const result = await AuthService.verifyOtp(
        data.tempToken,
        data.otpCode,
        ipAddress,
        userAgent
      );

      res.status(200).json({
        message: 'OTP verified. Login successful.',
        ...result,
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: 'Validation failed', details: error.errors });
        return;
      }
      const message = error instanceof Error ? error.message : 'OTP verification failed';
      res.status(401).json({ error: message });
    }
  }

  /**
   * POST /api/auth/2fa/setup
   * Initialize 2FA setup — returns QR code and secret.
   */
  static async setup2FA(req: Request, res: Response): Promise<void> {
    try {
      const data = setup2FASchema.parse(req.body);

      if (!req.user) {
        res.status(401).json({ error: 'Authentication required' });
        return;
      }

      const result = await AuthService.setup2FA(req.user.userId, data.method);

      res.status(200).json({
        message: 'Scan the QR code with your authenticator app, then verify with a code.',
        ...result,
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: 'Validation failed', details: error.errors });
        return;
      }
      const message = error instanceof Error ? error.message : '2FA setup failed';
      res.status(400).json({ error: message });
    }
  }

  /**
   * POST /api/auth/2fa/verify-setup
   * Confirm 2FA setup with a valid OTP code.
   */
  static async verify2FASetup(req: Request, res: Response): Promise<void> {
    try {
      const data = verify2FASetupSchema.parse(req.body);

      if (!req.user) {
        res.status(401).json({ error: 'Authentication required' });
        return;
      }

      const result = await AuthService.verify2FASetup(req.user.userId, data.otpCode);

      res.status(200).json({
        message: '2FA has been enabled. Save your backup codes securely.',
        ...result,
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: 'Validation failed', details: error.errors });
        return;
      }
      const message = error instanceof Error ? error.message : '2FA verification failed';
      res.status(400).json({ error: message });
    }
  }

  /**
   * POST /api/auth/2fa/disable
   * Disable 2FA (requires valid OTP).
   */
  static async disable2FA(req: Request, res: Response): Promise<void> {
    try {
      const data = disable2FASchema.parse(req.body);

      if (!req.user) {
        res.status(401).json({ error: 'Authentication required' });
        return;
      }

      const result = await AuthService.disable2FA(req.user.userId, data.otpCode);

      res.status(200).json({
        message: '2FA has been disabled.',
        ...result,
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: 'Validation failed', details: error.errors });
        return;
      }
      const message = error instanceof Error ? error.message : 'Failed to disable 2FA';
      res.status(400).json({ error: message });
    }
  }

  /**
   * POST /api/auth/refresh
   * Refresh an access token.
   */
  static async refreshToken(req: Request, res: Response): Promise<void> {
    try {
      const data = refreshTokenSchema.parse(req.body);
      const result = await AuthService.refreshToken(data.refreshToken);

      res.status(200).json({
        message: 'Token refreshed',
        ...result,
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: 'Validation failed', details: error.errors });
        return;
      }
      const message = error instanceof Error ? error.message : 'Token refresh failed';
      res.status(401).json({ error: message });
    }
  }

  /**
   * POST /api/auth/logout
   * Logout and invalidate the current session.
   */
  static async logout(req: Request, res: Response): Promise<void> {
    try {
      if (!req.user) {
        res.status(401).json({ error: 'Authentication required' });
        return;
      }

      const result = await AuthService.logout(req.user.sessionId, req.user.userId);

      res.status(200).json({
        message: 'Logged out successfully',
        ...result,
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Logout failed';
      res.status(500).json({ error: message });
    }
  }

  /**
   * GET /api/auth/me
   * Get current user info.
   */
  static async me(req: Request, res: Response): Promise<void> {
    if (!req.user) {
      res.status(401).json({ error: 'Authentication required' });
      return;
    }

    res.status(200).json({
      user: req.user,
    });
  }
}
