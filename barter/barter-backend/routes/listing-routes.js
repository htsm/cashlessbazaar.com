
import express from 'express';

import {
  createListingController,
  getMyListingsController,
  getListingByIdController,
  updateListingController,
  deleteListingController,
  submitListingController,
  uploadListingImagesController,
  removeListingImageController,
  setPrimaryListingImageController,
} from '../controllers/listing-controller.js';

import { authenticateUser } from '../middleware/auth-middleware.js';
import { executeQuery } from '../services/mysql-services.js';
import { validateListing } from '../validators/listing-validator.js';
import { uploadListingImages } from '../middleware/listing-upload-middleware.js';
import { validateListingImageUpload } from '../middleware/validate-listing-image-upload.js';

const router = express.Router();

const checkPlanLimit = async (req, res, next) => {
  try {
    const subs = await executeQuery(
      `SELECT p.posting_limit
       FROM subscriptions s
       JOIN plans p ON p.id = s.plan_id
       WHERE s.user_id = ? AND s.status = 'active'
       ORDER BY s.id DESC LIMIT 1`,
      [req.user.id],
    );
    let limit = subs[0]?.posting_limit;
    if (limit === undefined) {
      const free = await executeQuery('SELECT posting_limit FROM plans WHERE price = 0 LIMIT 1');
      limit = free[0]?.posting_limit ?? 1;
    }
    const usage = await executeQuery(
      'SELECT COUNT(*) AS used_count FROM listings WHERE user_id = ? AND deleted_at IS NULL',
      [req.user.id],
    );
    const used = Number(usage[0]?.used_count || 0);
    if (used >= Number(limit)) {
      return res.status(403).json({
        success: false,
        message: 'Upgrade your plan to list more products or services.',
      });
    }
    next();
  } catch (error) {
    next(error);
  }
};

router.use(authenticateUser);

// Create listing with optional image files.
router.post(
  '/',
  checkPlanLimit,
  uploadListingImages,
  validateListing,
  createListingController,
);

router.get('/my', getMyListingsController);
router.get('/mine', getMyListingsController);

// Separate image upload endpoint, retained for future listing edits.
router.post(
  '/:id/images',
  validateListingImageUpload,
  uploadListingImages,
  uploadListingImagesController,
);

router.get('/:id', getListingByIdController);

router.put(
  '/:id',
  validateListing,
  updateListingController,
);

router.delete('/:id', deleteListingController);

router.patch('/:id/submit', submitListingController);
router.post('/:id/submit', submitListingController);

router.delete('/:id/images/:imageId', removeListingImageController);
router.patch('/:id/images/:imageId/primary', setPrimaryListingImageController);

export default router;
