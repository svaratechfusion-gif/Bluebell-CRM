import prisma from '../config/database';

interface LogEntry {
  userId: string;
  action: string;
  details?: string;
  ipAddress?: string;
  userAgent?: string;
  deviceId?: string;
}

export class ActivityLogService {
  /**
   * Record a user activity in the audit log.
   */
  static async log(entry: LogEntry): Promise<void> {
    await prisma.activityLog.create({
      data: {
        userId: entry.userId,
        action: entry.action,
        details: entry.details,
        ipAddress: entry.ipAddress,
        userAgent: entry.userAgent,
        deviceId: entry.deviceId,
      },
    });
  }

  /**
   * Get activity logs for a specific user.
   */
  static async getUserLogs(userId: string, limit: number = 50, offset: number = 0) {
    return prisma.activityLog.findMany({
      where: { userId },
      orderBy: { timestamp: 'desc' },
      take: limit,
      skip: offset,
    });
  }

  /**
   * Get all activity logs (admin use).
   */
  static async getAllLogs(limit: number = 100, offset: number = 0) {
    return prisma.activityLog.findMany({
      orderBy: { timestamp: 'desc' },
      take: limit,
      skip: offset,
      include: {
        user: {
          select: { name: true, email: true, role: true },
        },
      },
    });
  }

  /**
   * Get suspicious activity patterns for a user.
   * Checks for rapid lead access, multiple failed logins, etc.
   */
  static async detectSuspiciousActivity(userId: string): Promise<{
    suspicious: boolean;
    reason?: string;
  }> {
    const fiveMinutesAgo = new Date(Date.now() - 5 * 60000);

    // Check for rapid actions in the last 5 minutes
    const recentActions = await prisma.activityLog.count({
      where: {
        userId,
        timestamp: { gte: fiveMinutesAgo },
      },
    });

    if (recentActions > 100) {
      return {
        suspicious: true,
        reason: `Unusually high activity: ${recentActions} actions in 5 minutes`,
      };
    }

    // Check for multiple failed login attempts
    const failedLogins = await prisma.activityLog.count({
      where: {
        userId,
        action: 'LOGIN_FAILED',
        timestamp: { gte: fiveMinutesAgo },
      },
    });

    if (failedLogins >= 5) {
      return {
        suspicious: true,
        reason: `${failedLogins} failed login attempts in 5 minutes`,
      };
    }

    return { suspicious: false };
  }
}
