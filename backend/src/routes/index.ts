import { Router } from 'express';
import { homeController, otpSenderAPI } from '../controllers/index.js';
import type { Router as ExpressRouter } from 'express';

const router : ExpressRouter = Router();

router.get('/', homeController);
router.post("/getOtp", otpSenderAPI);

export default router;