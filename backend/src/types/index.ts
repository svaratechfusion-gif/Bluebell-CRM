import { UserRole } from '@prisma/client';

export interface JwtPayload {
  userId: string;
  email: string;
  role: UserRole;
  sessionId: string;
  twoFactorVerified: boolean;
}

export interface LoginRequest {
  email: string;
  password: string;
  deviceId?: string;
}

export interface VerifyOtpRequest {
  tempToken: string;
  otpCode: string;
}

export interface Setup2FARequest {
  method: 'authenticator' | 'sms' | 'email';
}

export interface Verify2FASetupRequest {
  otpCode: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  phone?: string;
  password: string;
  role?: UserRole;
}

export interface RefreshTokenRequest {
  refreshToken: string;
}

// Role permission definitions
export const ROLE_PERMISSIONS: Record<UserRole, string[]> = {
  SUPER_ADMIN: [
    'users:read', 'users:write', 'users:delete',
    'leads:read', 'leads:write', 'leads:delete', 'leads:export',
    'customers:read', 'customers:write', 'customers:delete',
    'reports:read', 'reports:generate', 'reports:export',
    'settings:read', 'settings:write',
    'security:read', 'security:manage',
    'audit:read',
  ],
  ADMIN: [
    'users:read', 'users:write',
    'leads:read', 'leads:write', 'leads:delete',
    'customers:read', 'customers:write',
    'reports:read', 'reports:generate',
    'settings:read', 'settings:write',
    'security:read',
    'audit:read',
  ],
  SALES_MANAGER: [
    'leads:read', 'leads:write',
    'customers:read', 'customers:write',
    'reports:read', 'reports:generate',
  ],
  SALES_AGENT: [
    'leads:read', 'leads:write',
    'customers:read',
  ],
  FINANCE: [
    'reports:read', 'reports:generate', 'reports:export',
    'customers:read',
    'audit:read',
  ],
  AUDITOR: [
    'reports:read',
    'audit:read',
    'security:read',
  ],
};
