
import { executeQuery } from '../services/mysql-services.js';

export const validateListingImageUpload = async (req, res, next) => {
  try {
    const listingId = Number(req.params.id);
    const userId = req.user.id;

    if (!Number.isSafeInteger(listingId) || listingId <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Invalid listing ID.',
      });
    }

    const listings = await executeQuery(
      `SELECT id, status
       FROM listings
       WHERE id = ?
         AND user_id = ?
         AND deleted_at IS NULL
       LIMIT 1`,
      [listingId, userId],
    );

    if (!listings.length) {
      return res.status(404).json({
        success: false,
        message: 'Listing not found.',
      });
    }

    if (!['draft', 'rejected'].includes(listings[0].status)) {
      return res.status(400).json({
        success: false,
        message: 'Images can only be uploaded to draft or rejected listings.',
      });
    }

    const imageCounts = await executeQuery(
      `SELECT COUNT(*) AS total
       FROM listing_images
       WHERE listing_id = ?`,
      [listingId],
    );

    if (Number(imageCounts[0].total) >= 10) {
      return res.status(400).json({
        success: false,
        message: 'This listing already has the maximum of 10 images.',
      });
    }

    req.listing = listings[0];
    req.existingImageCount = Number(imageCounts[0].total);

    next();
  } catch (error) {
    next(error);
  }
};
