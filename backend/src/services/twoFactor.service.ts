import speakeasy from 'speakeasy';
import QRCode from 'qrcode';
import crypto from 'crypto';
import { config } from '../config';

export class TwoFactorService {
  /**
   * Generate a new TOTP secret for a user.
   * Compatible with Google Authenticator, Microsoft Authenticator, etc.
   */
  static generateSecret(userEmail: string): speakeasy.GeneratedSecret {
    const secret = speakeasy.generateSecret({
      name: `${config.twoFactor.appName} (${userEmail})`,
      issuer: config.twoFactor.issuer,
      length: 32,
    });
    return secret;
  }

  /**
   * Generate a QR code data URL for authenticator app scanning.
   */
  static async generateQRCode(otpauthUrl: string): Promise<string> {
    return QRCode.toDataURL(otpauthUrl);
  }

  /**
   * Verify a TOTP code against a user's secret.
   * Allows a window of 1 step (30 seconds) before and after.
   */
  static verifyToken(secret: string, token: string): boolean {
    return speakeasy.totp.verify({
      secret,
      encoding: 'base32',
      token,
      window: 1, // Allow 1 step before/after for clock drift
    });
  }

  /**
   * Generate backup codes for account recovery.
   * Each code is a one-time use code.
   */
  static generateBackupCodes(count: number = 10): string[] {
    const codes: string[] = [];
    for (let i = 0; i < count; i++) {
      const code = crypto.randomBytes(4).toString('hex').toUpperCase();
      // Format as XXXX-XXXX for readability
      codes.push(`${code.slice(0, 4)}-${code.slice(4, 8)}`);
    }
    return codes;
  }

  /**
   * Hash backup codes before storing in database.
   */
  static hashBackupCode(code: string): string {
    return crypto.createHash('sha256').update(code.replace('-', '')).digest('hex');
  }

  /**
   * Verify a backup code against stored hashed codes.
   */
  static verifyBackupCode(code: string, hashedCodes: string[]): { valid: boolean; index: number } {
    const hashedInput = this.hashBackupCode(code);
    const index = hashedCodes.indexOf(hashedInput);
    return { valid: index !== -1, index };
  }
}
