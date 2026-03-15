import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { UserRole } from '@prisma/client';
import { config } from '../config';
import { JwtPayload, ROLE_PERMISSIONS } from '../types';
import prisma from '../config/database';

// Extend Express Request to include user info
declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload;
    }
  }
}

/**
 * Middleware: Verify JWT access token and attach user to request.
 */
export const authenticate = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Access token required' });
    return;
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, config.jwt.secret) as JwtPayload;

    // Verify session is still active
    const session = await prisma.session.findUnique({
      where: { id: decoded.sessionId },
    });

    if (!session || !session.isActive) {
      res.status(401).json({ error: 'Session expired or invalidated' });
      return;
    }

    if (session.expiresAt < new Date()) {
      await prisma.session.update({
        where: { id: session.id },
        data: { isActive: false },
      });
      res.status(401).json({ error: 'Session expired' });
      return;
    }

    // Ensure 2FA was verified
    if (!decoded.twoFactorVerified) {
      res.status(403).json({ error: '2FA verification required' });
      return;
    }

    // Check for IP change (session hijacking protection)
    const currentIp = req.ip || req.socket.remoteAddress;
    if (session.ipAddress && currentIp && session.ipAddress !== currentIp) {
      // Create security alert for IP change
      await prisma.securityAlert.create({
        data: {
          userId: decoded.userId,
          alertType: 'IP_CHANGE_DETECTED',
          severity: 'HIGH',
          message: `IP changed during session from ${session.ipAddress} to ${currentIp}`,
          metadata: { oldIp: session.ipAddress, newIp: currentIp },
        },
      });
    }

    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ error: 'Invalid or expired access token' });
  }
};

/**
 * Middleware: Check if user has the required role.
 */
export const requireRole = (...allowedRoles: UserRole[]) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({ error: 'Authentication required' });
      return;
    }

    if (!allowedRoles.includes(req.user.role)) {
      res.status(403).json({ error: 'Insufficient permissions for this action' });
      return;
    }

    next();
  };
};

/**
 * Middleware: Check if user has a specific permission.
 */
export const requirePermission = (permission: string) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({ error: 'Authentication required' });
      return;
    }

    const userPermissions = ROLE_PERMISSIONS[req.user.role];

    if (!userPermissions || !userPermissions.includes(permission)) {
      res.status(403).json({
        error: 'You do not have permission to perform this action',
      });
      return;
    }

    next();
  };
};
