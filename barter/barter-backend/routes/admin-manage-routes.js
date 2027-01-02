import express from 'express';
import { authenticateAdmin } from '../middleware/admin-auth-middleware.js';
import { requirePermission } from '../middleware/admin-permission-middleware.js';
import { executeQuery } from '../services/mysql-services.js';
import { addAuditLog } from '../services/audit-service.js';

const router = express.Router();
router.use(authenticateAdmin);

router.get('/dashboard', async (_req, res, next) => {
  try {
    const rows = await executeQuery(
      `SELECT
         (SELECT COUNT(*) FROM users WHERE deleted_at IS NULL) AS total_users,
         (SELECT COUNT(*) FROM listings WHERE status = 'pending' AND deleted_at IS NULL) AS pending_listings,
         (SELECT COUNT(*) FROM listings WHERE status = 'approved' AND deleted_at IS NULL) AS approved_listings,
         (SELECT COUNT(*) FROM orders) AS total_orders,
         (SELECT COUNT(*) FROM subscriptions
          WHERE status = 'active' AND (ends_at IS NULL OR ends_at > NOW())) AS active_subscribers,
         (SELECT COUNT(*) FROM plans WHERE is_active = 1) AS active_plans`,
    );
    res.status(200).json({ success: true, message: 'Dashboard summary fetched.', data: rows[0] });
  } catch (error) {
    next(error);
  }
});

// Users
router.get('/users', requirePermission('users.read'), async (_req, res, next) => {
  try {
    const rows = await executeQuery(
      `SELECT id, name, mobile, email, city, state, status, last_login_at, created_at
       FROM users WHERE deleted_at IS NULL ORDER BY id DESC LIMIT 100`,
    );
    res.status(200).json({ success: true, message: 'Users fetched.', data: rows });
  } catch (error) {
    next(error);
  }
});

router.patch('/users/:id/status', requirePermission('users.suspend'), async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const { status } = req.body;
    if (!['active', 'suspended', 'blocked'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status.' });
    }
    await executeQuery('UPDATE users SET status = ? WHERE id = ?', [status, id]);
    await addAuditLog(req.admin.id, 'user.status', 'user', id, { status });
    res.status(200).json({ success: true, message: `User status updated to ${status}.` });
  } catch (error) {
    next(error);
  }
});

router.delete('/users/:id', requirePermission('users.suspend'), async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    await executeQuery('UPDATE users SET deleted_at = NOW(), status = \'deleted\' WHERE id = ?', [id]);
    await addAuditLog(req.admin.id, 'user.delete', 'user', id, {});
    res.status(200).json({ success: true, message: 'User deleted.' });
  } catch (error) {
    next(error);
  }
});

// Listings by type (products / services)
router.get('/listings', requirePermission('listings.approve'), async (req, res, next) => {
  try {
    const type = ['product', 'service'].includes(req.query.type) ? req.query.type : null;
    const where = type
      ? `WHERE l.listing_type = ? AND l.deleted_at IS NULL`
      : `WHERE l.deleted_at IS NULL`;
    const params = type ? [type] : [];
    const rows = await executeQuery(
      `SELECT l.id, l.title, l.listing_type, l.selling_mode, l.price, l.status, l.created_at,
              (SELECT li.image_url FROM listing_images li WHERE li.listing_id = l.id
               ORDER BY li.is_primary DESC, li.order_no ASC, li.id ASC LIMIT 1) AS primary_image,
              u.name AS seller_name, u.mobile AS seller_mobile, c.title AS category_title
       FROM listings l
       JOIN users u ON u.id = l.user_id
       JOIN categories c ON c.id = l.category_id
       ${where}
       ORDER BY l.id DESC LIMIT 200`,
      params,
    );
    res.status(200).json({ success: true, message: 'Listings fetched.', data: rows });
  } catch (error) {
    next(error);
  }
});

router.delete('/listings/:id', requirePermission('listings.approve'), async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const result = await executeQuery(
      `UPDATE listings SET deleted_at = NOW() WHERE id = ? AND deleted_at IS NULL`, [id],
    );
    if (!result.affectedRows) return res.status(404).json({ success: false, message: 'Listing not found.' });
    await addAuditLog(req.admin.id, 'listing.delete', 'listing', id, {});
    res.status(200).json({ success: true, message: 'Listing deleted.' });
  } catch (error) { next(error); }
});

// Auctions (live / completed)
router.get('/auctions', requirePermission('listings.approve'), async (req, res, next) => {
  try {
    const group = req.query.status === 'completed' ? 'completed' : 'live';
    const where =
      group === 'completed'
        ? `WHERE a.status IN ('sold', 'failed', 'cancelled', 'awaiting_payment')`
        : `WHERE a.status IN ('live', 'scheduled')`;
    const rows = await executeQuery(
      `SELECT a.*, l.title AS listing_title, u.name AS seller_name, b.name AS bidder_name
       FROM auctions a
       JOIN listings l ON l.id = a.listing_id
       JOIN users u ON u.id = l.user_id
       LEFT JOIN users b ON b.id = a.current_bidder_id
       ${where}
       ORDER BY a.id DESC LIMIT 200`,
    );
    res.status(200).json({ success: true, message: 'Auctions fetched.', data: rows });
  } catch (error) {
    next(error);
  }
});

// Orders
router.get('/orders', requirePermission('orders.read'), async (_req, res, next) => {
  try {
    const rows = await executeQuery(
      `SELECT o.*, b.name AS buyer_name, s.name AS seller_name
       FROM orders o
       LEFT JOIN users b ON b.id = o.buyer_id
       LEFT JOIN users s ON s.id = o.seller_id
       ORDER BY o.id DESC LIMIT 100`,
    );
    res.status(200).json({ success: true, message: 'Orders fetched.', data: rows });
  } catch (error) {
    next(error);
  }
});

// Disputes
router.get('/disputes', requirePermission('disputes.resolve'), async (_req, res, next) => {
  try {
    const rows = await executeQuery(
      `SELECT d.*, u.name AS raised_by_name, u.mobile AS raised_by_mobile
       FROM disputes d
       JOIN users u ON u.id = d.raised_by
       ORDER BY d.id DESC`,
    );
    res.status(200).json({ success: true, message: 'Disputes fetched.', data: rows });
  } catch (error) {
    next(error);
  }
});

router.post('/disputes/:id/resolve', requirePermission('disputes.resolve'), async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const resolution = String(req.body.resolution || '').trim();
    if (!resolution) {
      return res.status(400).json({ success: false, message: 'Resolution text is required.' });
    }
    await executeQuery(
      `UPDATE disputes SET status = 'resolved', resolution = ?, resolved_by = ? WHERE id = ?`,
      [resolution, req.admin.id, id],
    );
    await addAuditLog(req.admin.id, 'dispute.resolve', 'dispute', id, { resolution });
    res.status(200).json({ success: true, message: 'Dispute resolved.' });
  } catch (error) {
    next(error);
  }
});

// Settings
router.get('/settings', requirePermission('settings.manage'), async (_req, res, next) => {
  try {
    const rows = await executeQuery('SELECT setting_key, setting_value FROM settings ORDER BY setting_key ASC');
    res.status(200).json({ success: true, message: 'Settings fetched.', data: rows });
  } catch (error) {
    next(error);
  }
});

router.put('/settings/:key', requirePermission('settings.manage'), async (req, res, next) => {
  try {
    const key = String(req.params.key);
    const value = String(req.body.value ?? '');
    await executeQuery(
      `INSERT INTO settings (setting_key, setting_value) VALUES (?, ?)
       ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value)`,
      [key, value],
    );
    await addAuditLog(req.admin.id, 'setting.update', 'setting', null, { key, value });
    res.status(200).json({ success: true, message: 'Setting updated.' });
  } catch (error) {
    next(error);
  }
});

export default router;
