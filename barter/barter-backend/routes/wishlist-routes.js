import express from 'express';
import { authenticateUser } from '../middleware/auth-middleware.js';
import { executeQuery } from '../services/mysql-services.js';

const router = express.Router();
router.use(authenticateUser);

router.get('/', async (req, res, next) => {
  try {
    const rows = await executeQuery(
      `SELECT w.listing_id, w.created_at, l.title, l.price, l.slug, l.listing_type, l.selling_mode, l.city, l.state,
              (SELECT li.image_url FROM listing_images li WHERE li.listing_id = l.id ORDER BY li.is_primary DESC, li.order_no ASC, li.id ASC LIMIT 1) AS primary_image
       FROM wishlists w JOIN listings l ON l.id = w.listing_id
       WHERE w.user_id = ? AND l.status = 'approved' AND l.deleted_at IS NULL
       ORDER BY w.created_at DESC`,
      [req.user.id],
    );
    res.status(200).json({ success: true, message: 'Wishlist fetched successfully.', data: rows });
  } catch (error) { next(error); }
});

router.post('/:listingId', async (req, res, next) => {
  try {
    const listingId = Number(req.params.listingId);
    const listings = await executeQuery(
      `SELECT id FROM listings WHERE id = ? AND status = 'approved' AND deleted_at IS NULL LIMIT 1`,
      [listingId],
    );
    if (!listings.length) return res.status(404).json({ success: false, message: 'Listing not found.' });
    await executeQuery('INSERT IGNORE INTO wishlists (user_id, listing_id) VALUES (?, ?)', [req.user.id, listingId]);
    res.status(201).json({ success: true, message: 'Listing added to wishlist.' });
  } catch (error) { next(error); }
});

router.delete('/:listingId', async (req, res, next) => {
  try {
    await executeQuery('DELETE FROM wishlists WHERE user_id = ? AND listing_id = ?', [req.user.id, Number(req.params.listingId)]);
    res.status(200).json({ success: true, message: 'Listing removed from wishlist.' });
  } catch (error) { next(error); }
});

export default router;
