import { Router } from 'express';
import { homeController, sendOtp , verifyOtp , login , getCurrentUser , logout } from '../controllers/auth.controller.js';
import type { Router as ExpressRouter } from 'express';

const router : ExpressRouter = Router();

router.get('/', homeController);
router.post("/send-otp", sendOtp);
router.post('/verify-otp', verifyOtp);
router.post('/login', login);
router.get('/me', getCurrentUser);
router.post('/logout', logout);

export default router;