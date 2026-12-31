import express from 'express';
import { authenticateUser } from '../middleware/auth-middleware.js';
import { executeQuery, executeTransaction } from '../services/mysql-services.js';

const router = express.Router();
router.use(authenticateUser);

// GET /api/orders -> buyer orders
router.get('/', async (req, res, next) => {
  try {
    const rows = await executeQuery(
      `SELECT o.*, oi.title, oi.listing_id, oi.quantity, oi.unit_price,
              u.name AS seller_name, u.mobile AS seller_mobile
       FROM orders o
       LEFT JOIN order_items oi ON oi.order_id = o.id
       LEFT JOIN users u ON u.id = o.seller_id
       WHERE o.buyer_id = ?
       ORDER BY o.id DESC`,
      [req.user.id],
    );
    res.status(200).json({ success: true, message: 'Orders fetched.', data: rows });
  } catch (error) {
    next(error);
  }
});

// GET /api/orders/sales -> seller orders
router.get('/sales', async (req, res, next) => {
  try {
    const rows = await executeQuery(
      `SELECT o.*, oi.title, oi.listing_id, oi.quantity, oi.unit_price,
              u.name AS buyer_name, u.mobile AS buyer_mobile
       FROM orders o
       LEFT JOIN order_items oi ON oi.order_id = o.id
       LEFT JOIN users u ON u.id = o.buyer_id
       WHERE o.seller_id = ?
       ORDER BY o.id DESC`,
      [req.user.id],
    );
    res.status(200).json({ success: true, message: 'Sales fetched.', data: rows });
  } catch (error) {
    next(error);
  }
});

// POST /api/orders/:id/pay -> mark payment verified (dev/test-safe)
router.post('/:id/pay', async (req, res, next) => {
  try {
    const orderId = Number(req.params.id);
    const paymentRef = req.body.razorpay_payment_id || `pay_test_${Date.now()}`;

    await executeTransaction(async (conn) => {
      const [orders] = await conn.execute(
        'SELECT id, payment_id, buyer_id, status FROM orders WHERE id = ? LIMIT 1',
        [orderId],
      );
      if (!orders.length || orders[0].buyer_id !== req.user.id) {
        const err = new Error('Order not found.');
        err.statusCode = 404;
        throw err;
      }
      const order = orders[0];
      if (order.status !== 'pending_payment') {
        const err = new Error('Order is not awaiting payment.');
        err.statusCode = 400;
        throw err;
      }

      await conn.execute(`UPDATE orders SET status = 'paid' WHERE id = ?`, [orderId]);
      if (order.payment_id) {
        await conn.execute(
          `UPDATE payments SET status = 'paid', razorpay_payment_id = ? WHERE id = ?`,
          [paymentRef, order.payment_id],
        );
      }
      await conn.execute(
        `UPDATE listing_holds lh
         JOIN order_items oi ON oi.hold_id = lh.id
         SET lh.status = 'completed'
         WHERE oi.order_id = ?`,
        [orderId],
      );
    });

    res.status(200).json({ success: true, message: 'Payment confirmed.' });
  } catch (error) {
    next(error);
  }
});

// PATCH /api/orders/:id/status -> seller ships / buyer completes
router.patch('/:id/status', async (req, res, next) => {
  try {
    const orderId = Number(req.params.id);
    const { status } = req.body;
    const allowed = ['shipped', 'delivered', 'completed', 'cancelled'];
    if (!allowed.includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status.' });
    }

    const orders = await executeQuery('SELECT buyer_id, seller_id FROM orders WHERE id = ? LIMIT 1', [orderId]);
    if (!orders.length) {
      return res.status(404).json({ success: false, message: 'Order not found.' });
    }
    const order = orders[0];
    if (order.buyer_id !== req.user.id && order.seller_id !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not authorized for this order.' });
    }

    await executeQuery('UPDATE orders SET status = ? WHERE id = ?', [status, orderId]);
    res.status(200).json({ success: true, message: `Order marked as ${status}.` });
  } catch (error) {
    next(error);
  }
});

export default router;
