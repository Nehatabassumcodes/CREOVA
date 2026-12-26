import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { z } from 'zod';
import {
  register,
  login,
  logout,
  getMe,
  forgotPassword,
  resetPassword,
} from '../controllers/authController.js';
import {
  updateAccount,
  changePassword,
  deleteAccount,
} from '../controllers/accountController.js';
import { requireAuth } from '../middleware/authMiddleware.js';
import { validateBody } from '../middleware/validate.js';
import { issueCsrfToken, verifyCsrf } from '../middleware/csrfMiddleware.js';

const router = Router();

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 25,
  message: { status: 'fail', message: 'Too many requests. Please wait a bit and try again.' },
});

const registerSchema = z.object({
  fullName: z.string().min(2, 'Full name must be at least 2 characters').max(80),
  email: z.string().email('Enter a valid email address'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Include at least one uppercase letter')
    .regex(/[0-9]/, 'Include at least one number'),
  acceptTerms: z.literal(true, {
    errorMap: () => ({ message: 'You must accept the terms to continue' }),
  }),
});

const loginSchema = z.object({
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(1, 'Password is required'),
  rememberMe: z.boolean().optional(),
});

const forgotSchema = z.object({
  email: z.string().email('Enter a valid email address'),
});

const resetSchema = z.object({
  token: z.string().min(10, 'Reset token is missing or invalid'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Include at least one uppercase letter')
    .regex(/[0-9]/, 'Include at least one number'),
});

router.get('/csrf', issueCsrfToken);
router.get('/me', requireAuth, getMe);

router.post('/register', authLimiter, verifyCsrf, validateBody(registerSchema), register);
router.post('/login', authLimiter, verifyCsrf, validateBody(loginSchema), login);
router.post('/logout', verifyCsrf, logout);
router.post('/forgot-password', authLimiter, verifyCsrf, validateBody(forgotSchema), forgotPassword);
router.post('/reset-password', authLimiter, verifyCsrf, validateBody(resetSchema), resetPassword);

router.put('/account', requireAuth, verifyCsrf, validateBody(z.object({ fullName: z.string().min(2).max(80) })), updateAccount);
router.put('/password', requireAuth, verifyCsrf, validateBody(z.object({
  currentPassword: z.string().min(1),
  newPassword: z.string().min(8).regex(/[A-Z]/).regex(/[0-9]/),
})), changePassword);
router.delete('/account', requireAuth, verifyCsrf, deleteAccount);

export default router;
