import { Router } from 'express';
import { SecurityController } from '../controllers/security.controller';
import { authenticate, requireRole } from '../middleware/auth.middleware';

const router = Router();

// All security routes require authentication
router.use(authenticate);

// Activity logs (admin only)
router.get('/logs', requireRole('SUPER_ADMIN', 'ADMIN', 'AUDITOR'), SecurityController.getActivityLogs);

// Security alerts (admin only)
router.get('/alerts', requireRole('SUPER_ADMIN', 'ADMIN'), SecurityController.getSecurityAlerts);
router.post('/alerts/:id/resolve', requireRole('SUPER_ADMIN', 'ADMIN'), SecurityController.resolveAlert);

// Session management (any authenticated user)
router.get('/sessions', SecurityController.getActiveSessions);
router.delete('/sessions/:id', SecurityController.terminateSession);

export default router;
