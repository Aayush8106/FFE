import { Router } from 'express';
import { homeController, sendOtp , verifyOtp , login , getCurrentUser , logout } from '../controllers/auth.controller.js';
import type { Router as ExpressRouter } from 'express';
import { requireAuth } from '../middleware/auth.middleware.js';
import { loginLimiter, otpSendLimiter, otpVerifyLimiter } from '../middleware/rateLimit.middleware.js';

const router : ExpressRouter = Router();

router.get('/', homeController);
router.post('/send-otp', otpSendLimiter, sendOtp);
router.post('/verify-otp', otpVerifyLimiter, verifyOtp);
router.post('/login', loginLimiter, login);
router.get('/me', requireAuth , getCurrentUser);
router.post('/logout', logout);

export default router;