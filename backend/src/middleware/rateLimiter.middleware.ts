import rateLimit from 'express-rate-limit';
import { config } from '../config';

/**
 * General API rate limiter.
 */
export const apiLimiter = rateLimit({
  windowMs: config.rateLimit.windowMs,
  max: config.rateLimit.maxRequests,
  message: {
    error: 'Too many requests. Please try again later.',
  },
  standardHeaders: true,
  legacyHeaders: false,
});

/**
 * Strict rate limiter for login attempts.
 * Prevents brute force attacks on authentication endpoints.
 */
export const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: config.rateLimit.loginMaxAttempts,
  message: {
    error: 'Too many login attempts. Please try again in 15 minutes.',
  },
  standardHeaders: true,
  legacyHeaders: false,
  skipSuccessfulRequests: true,
});

/**
 * Rate limiter for OTP verification.
 */
export const otpLimiter = rateLimit({
  windowMs: 5 * 60 * 1000, // 5 minutes
  max: 5, // 5 OTP attempts per 5 minutes
  message: {
    error: 'Too many OTP verification attempts. Please try again later.',
  },
  standardHeaders: true,
  legacyHeaders: false,
});
