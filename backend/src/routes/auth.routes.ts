import { Router } from 'express';
import { homeController, sendOtp , verifyOtp } from '../controllers/auth.controller.js';
import type { Router as ExpressRouter } from 'express';

const router : ExpressRouter = Router();

router.get('/', homeController);
router.post("/send-otp", sendOtp);
router.post('/verify-otp', verifyOtp);

export default router;