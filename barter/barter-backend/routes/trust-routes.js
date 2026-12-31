import express from 'express';
import { authenticateUser } from '../middleware/auth-middleware.js';
import { executeQuery } from '../services/mysql-services.js';

const router = express.Router();
router.use(authenticateUser);

// Notifications
router.get('/notifications', async (req, res, next) => {
  try {
    const rows = await executeQuery(
      'SELECT * FROM notifications WHERE user_id = ? ORDER BY id DESC LIMIT 50',
      [req.user.id],
    );
    res.status(200).json({ success: true, message: 'Notifications fetched.', data: rows });
  } catch (error) {
    next(error);
  }
});

router.patch('/notifications/:id/read', async (req, res, next) => {
  try {
    await executeQuery(
      'UPDATE notifications SET read_at = NOW() WHERE id = ? AND user_id = ?',
      [Number(req.params.id), req.user.id],
    );
    res.status(200).json({ success: true, message: 'Notification marked as read.' });
  } catch (error) {
    next(error);
  }
});

// Reviews
router.post('/reviews', async (req, res, next) => {
  try {
    const revieweeId = Number(req.body.reviewee_id);
    const rating = Math.min(5, Math.max(1, Number(req.body.rating) || 5));
    const comment = req.body.comment ? String(req.body.comment).trim() : null;
    const orderId = req.body.order_id ? Number(req.body.order_id) : null;
    const exchangeId = req.body.exchange_id ? Number(req.body.exchange_id) : null;

    await executeQuery(
      `INSERT INTO reviews (reviewer_id, reviewee_id, order_id, exchange_id, rating, comment)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [req.user.id, revieweeId, orderId, exchangeId, rating, comment],
    );
    res.status(201).json({ success: true, message: 'Review submitted.' });
  } catch (error) {
    next(error);
  }
});

// Reports
router.post('/reports', async (req, res, next) => {
  try {
    const { target_type, target_id, reason } = req.body;
    if (!['listing', 'user', 'message'].includes(target_type) || !target_id || !String(reason || '').trim()) {
      return res.status(400).json({ success: false, message: 'Valid target_type, target_id, and reason are required.' });
    }
    await executeQuery(
      `INSERT INTO reports (reporter_id, target_type, target_id, reason, status)
       VALUES (?, ?, ?, ?, 'open')`,
      [req.user.id, target_type, Number(target_id), String(reason).trim()],
    );
    res.status(201).json({ success: true, message: 'Report submitted.' });
  } catch (error) {
    next(error);
  }
});

// Disputes
router.get('/disputes', async (req, res, next) => {
  try {
    const rows = await executeQuery(
      'SELECT * FROM disputes WHERE raised_by = ? ORDER BY id DESC',
      [req.user.id],
    );
    res.status(200).json({ success: true, message: 'Disputes fetched.', data: rows });
  } catch (error) {
    next(error);
  }
});

router.post('/disputes', async (req, res, next) => {
  try {
    const orderId = req.body.order_id ? Number(req.body.order_id) : null;
    const exchangeId = req.body.exchange_id ? Number(req.body.exchange_id) : null;
    const reason = String(req.body.reason || '').trim();
    if (!reason || (!orderId && !exchangeId)) {
      return res.status(400).json({ success: false, message: 'Provide a reason and order_id or exchange_id.' });
    }
    await executeQuery(
      `INSERT INTO disputes (raised_by, order_id, exchange_id, reason, status)
       VALUES (?, ?, ?, ?, 'open')`,
      [req.user.id, orderId, exchangeId, reason],
    );
    res.status(201).json({ success: true, message: 'Dispute raised.' });
  } catch (error) {
    next(error);
  }
});

export default router;
