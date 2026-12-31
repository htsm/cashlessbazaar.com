import express from 'express';
import { sendAdminOtp, loginAdmin, refreshAdmin, logoutAdmin } from '../controllers/admin-auth-controller.js';
import { authenticateAdmin } from '../middleware/admin-auth-middleware.js';
import { otpRateLimiter } from '../middleware/rate-limit-middleware.js';

const router = express.Router();

router.post('/send-otp', otpRateLimiter, sendAdminOtp);
router.post('/login', otpRateLimiter, loginAdmin);
router.post('/refresh', refreshAdmin);
router.post('/logout', authenticateAdmin, logoutAdmin);

export default router;
