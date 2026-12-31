
import express from 'express';

import {
  createVendorProfile,
  getVendorProfile,
  updateVendorProfile,
} from '../controllers/vendor-controller.js';

import { authenticateUser } from '../middleware/auth-middleware.js';

const router = express.Router();

// All vendor profile routes require authentication
router.use(authenticateUser);

router.post('/profile', createVendorProfile);
router.get('/profile', getVendorProfile);
router.put('/profile', updateVendorProfile);

router.post('/me', createVendorProfile);
router.get('/me', getVendorProfile);
router.put('/me', updateVendorProfile);

export default router;
