
import express from 'express';

import {
  getUserProfile,
  updateUserProfile,
} from '../controllers/user-controller.js';

import { authenticateUser } from '../middleware/auth-middleware.js';
import { profileUpload } from '../middleware/profile-upload-middleware.js';
import { uploadUserPhoto } from '../controllers/user-controller.js';
import addressRoutes from './address-routes.js';

const router = express.Router();

// Get logged-in user's profile
router.get('/profile', authenticateUser, getUserProfile);
router.put('/profile', authenticateUser, updateUserProfile);

router.get('/me', authenticateUser, getUserProfile);
router.put('/me', authenticateUser, updateUserProfile);
router.post('/me/photo', authenticateUser, profileUpload.single('photo'), uploadUserPhoto);

router.use('/me/addresses', authenticateUser, addressRoutes);

export default router;
