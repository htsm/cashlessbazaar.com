import express from 'express';
import { loginAdmin, refreshAdmin, logoutAdmin } from '../controllers/admin-auth-controller.js';
import { authenticateAdmin } from '../middleware/admin-auth-middleware.js';
import { loginRateLimiter } from '../middleware/rate-limit-middleware.js';

const router = express.Router();

router.post('/login', loginRateLimiter, loginAdmin);
router.post('/refresh', refreshAdmin);
router.post('/logout', authenticateAdmin, logoutAdmin);

export default router;
