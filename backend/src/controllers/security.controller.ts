import { Request, Response } from 'express';
import prisma from '../config/database';
import { ActivityLogService } from '../services/activityLog.service';

export class SecurityController {
  /**
   * GET /api/security/logs
   * Get activity logs (admin only).
   */
  static async getActivityLogs(req: Request, res: Response): Promise<void> {
    try {
      const limit = parseInt(req.query.limit as string) || 100;
      const offset = parseInt(req.query.offset as string) || 0;

      const logs = await ActivityLogService.getAllLogs(limit, offset);

      res.status(200).json({ logs });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to fetch logs';
      res.status(500).json({ error: message });
    }
  }

  /**
   * GET /api/security/alerts
   * Get security alerts (admin only).
   */
  static async getSecurityAlerts(req: Request, res: Response): Promise<void> {
    try {
      const limit = parseInt(req.query.limit as string) || 50;
      const offset = parseInt(req.query.offset as string) || 0;
      const unresolved = req.query.unresolved === 'true';

      const where = unresolved ? { resolved: false } : {};

      const alerts = await prisma.securityAlert.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        take: limit,
        skip: offset,
        include: {
          user: {
            select: { name: true, email: true, role: true },
          },
        },
      });

      res.status(200).json({ alerts });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to fetch alerts';
      res.status(500).json({ error: message });
    }
  }

  /**
   * POST /api/security/alerts/:id/resolve
   * Resolve a security alert.
   */
  static async resolveAlert(req: Request, res: Response): Promise<void> {
    try {
      if (!req.user) {
        res.status(401).json({ error: 'Authentication required' });
        return;
      }

      const alert = await prisma.securityAlert.update({
        where: { id: req.params.id },
        data: {
          resolved: true,
          resolvedBy: req.user.userId,
          resolvedAt: new Date(),
        },
      });

      res.status(200).json({
        message: 'Alert resolved',
        alert,
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to resolve alert';
      res.status(500).json({ error: message });
    }
  }

  /**
   * GET /api/security/sessions
   * Get active sessions for current user.
   */
  static async getActiveSessions(req: Request, res: Response): Promise<void> {
    try {
      if (!req.user) {
        res.status(401).json({ error: 'Authentication required' });
        return;
      }

      const sessions = await prisma.session.findMany({
        where: {
          userId: req.user.userId,
          isActive: true,
        },
        select: {
          id: true,
          ipAddress: true,
          userAgent: true,
          deviceId: true,
          createdAt: true,
          expiresAt: true,
        },
        orderBy: { createdAt: 'desc' },
      });

      res.status(200).json({ sessions });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to fetch sessions';
      res.status(500).json({ error: message });
    }
  }

  /**
   * DELETE /api/security/sessions/:id
   * Terminate a specific session.
   */
  static async terminateSession(req: Request, res: Response): Promise<void> {
    try {
      if (!req.user) {
        res.status(401).json({ error: 'Authentication required' });
        return;
      }

      const session = await prisma.session.findUnique({
        where: { id: req.params.id },
      });

      if (!session || session.userId !== req.user.userId) {
        res.status(404).json({ error: 'Session not found' });
        return;
      }

      await prisma.session.update({
        where: { id: req.params.id },
        data: { isActive: false },
      });

      res.status(200).json({ message: 'Session terminated' });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to terminate session';
      res.status(500).json({ error: message });
    }
  }
}
