
import express from 'express';

import {
  sendOtp,
  verifyOtpAndLogin,
  logoutUser,
  refreshAccessToken,
} from '../controllers/auth-controller.js';
import { authenticateUser } from '../middleware/auth-middleware.js';
import { otpRateLimiter } from '../middleware/rate-limit-middleware.js';

const router = express.Router();

// Generate OTP
router.post('/send-otp', otpRateLimiter, sendOtp);

router.post('/verify-otp', verifyOtpAndLogin);

router.post('/logout', authenticateUser, logoutUser);

router.post('/refresh', refreshAccessToken);

export default router;
