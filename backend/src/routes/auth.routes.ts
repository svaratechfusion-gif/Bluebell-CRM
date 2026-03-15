import { Router } from 'express';
import { AuthController } from '../controllers/auth.controller';
import { authenticate } from '../middleware/auth.middleware';
import { loginLimiter, otpLimiter } from '../middleware/rateLimiter.middleware';

const router = Router();

// Public routes (no authentication required)
router.post('/register', AuthController.register);
router.post('/login', loginLimiter, AuthController.login);
router.post('/verify-otp', otpLimiter, AuthController.verifyOtp);
router.post('/refresh', AuthController.refreshToken);

// Protected routes (authentication required)
router.post('/2fa/setup', authenticate, AuthController.setup2FA);
router.post('/2fa/verify-setup', authenticate, AuthController.verify2FASetup);
router.post('/2fa/disable', authenticate, AuthController.disable2FA);
router.post('/logout', authenticate, AuthController.logout);
router.get('/me', authenticate, AuthController.me);

export default router;
