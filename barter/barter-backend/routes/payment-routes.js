import crypto from 'node:crypto';
import express from 'express';
import { authenticateUser } from '../middleware/auth-middleware.js';
import { authenticateAdmin } from '../middleware/admin-auth-middleware.js';
import { requirePermission } from '../middleware/admin-permission-middleware.js';
import { executeQuery, executeTransaction } from '../services/mysql-services.js';

const router = express.Router();

const getRazorpayKeys = () => ({
  keyId: (process.env.RAZORPAY_KEY_ID || '').trim(),
  keySecret: (process.env.RAZORPAY_KEY_SECRET || '').trim(),
});

// GET /api/payments/config (public - returns only public key_id)
router.get('/payments/config', (_req, res) => {
  const { keyId } = getRazorpayKeys();
  res.status(200).json({
    success: true,
    data: { razorpay_key_id: keyId },
  });
});

// POST /api/payments/razorpay/create-order (auth)
router.post('/payments/razorpay/create-order', authenticateUser, async (req, res, next) => {
  try {
    const { keyId, keySecret } = getRazorpayKeys();
    if (!keyId || !keySecret) {
      return res.status(500).json({ success: false, message: 'Razorpay is not configured on server.' });
    }

    const purpose = req.body.purpose === 'subscription' ? 'subscription' : 'order';
    let amountInr = 0;
    let referenceId = null;
    let notes = { user_id: String(req.user.id), purpose };

    if (purpose === 'subscription') {
      const planId = Number(req.body.plan_id);
      const plans = await executeQuery('SELECT * FROM plans WHERE id = ? AND is_active = 1 LIMIT 1', [planId]);
      if (!plans.length) {
        return res.status(404).json({ success: false, message: 'Plan not found.' });
      }
      amountInr = Number(plans[0].price);
      if (amountInr <= 0) {
        return res.status(400).json({ success: false, message: 'Free plans do not require payment.' });
      }
      referenceId = planId;
      notes.plan_id = String(planId);
      notes.plan_name = plans[0].name;
    } else {
      const paymentId = Number(req.body.payment_id);
      if (paymentId) {
        const payRows = await executeQuery(
          'SELECT * FROM payments WHERE id = ? AND user_id = ? LIMIT 1',
          [paymentId, req.user.id],
        );
        if (!payRows.length) {
          return res.status(404).json({ success: false, message: 'Payment record not found.' });
        }
        amountInr = Number(payRows[0].amount);
        referenceId = paymentId;
        notes.payment_id = String(paymentId);
      } else {
        amountInr = Number(req.body.amount || 0);
      }
    }

    if (!amountInr || amountInr <= 0) {
      return res.status(400).json({ success: false, message: 'Invalid payment amount.' });
    }

    const amountPaise = Math.round(amountInr * 100);
    const authHeader = Buffer.from(`${keyId}:${keySecret}`).toString('base64');

    const rzpRes = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: {
        Authorization: `Basic ${authHeader}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount: amountPaise,
        currency: 'INR',
        receipt: `${purpose}_${req.user.id}_${Date.now()}`,
        notes,
      }),
    });

    const rzpData = await rzpRes.json();
    if (!rzpRes.ok) {
      const upstreamMessage = rzpData?.error?.description || '';
      const authenticationFailed =
        rzpRes.status === 401 || /authentication failed/i.test(upstreamMessage);
      return res.status(400).json({
        success: false,
        message: authenticationFailed
          ? 'Razorpay rejected the backend credentials. Set a matching RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET pair for the same Test or Live mode, then restart the backend.'
          : upstreamMessage || 'Failed to create Razorpay order.',
      });
    }

    if (purpose === 'order' && referenceId) {
      await executeQuery('UPDATE payments SET razorpay_order_id = ? WHERE id = ?', [rzpData.id, referenceId]);
    } else if (purpose === 'subscription') {
      const payInsert = await executeQuery(
        `INSERT INTO payments (user_id, purpose, amount, currency, razorpay_order_id, status)
         VALUES (?, 'subscription', ?, 'INR', ?, 'created')`,
        [req.user.id, amountInr, rzpData.id],
      );
      referenceId = payInsert.insertId;
    }

    res.status(201).json({
      success: true,
      message: 'Razorpay order created.',
      data: {
        razorpay_order_id: rzpData.id,
        razorpay_key_id: keyId,
        amount: rzpData.amount,
        currency: rzpData.currency,
        payment_id: referenceId,
      },
    });
  } catch (error) {
    next(error);
  }
});

// POST /api/payments/razorpay/verify (auth)
router.post('/payments/razorpay/verify', authenticateUser, async (req, res, next) => {
  try {
    const { keySecret } = getRazorpayKeys();
    const {
      razorpay_order_id: rzpOrderId,
      razorpay_payment_id: rzpPaymentId,
      razorpay_signature: rzpSignature,
      purpose,
      plan_id: planId,
    } = req.body;

    if (!rzpOrderId || !rzpPaymentId || !rzpSignature) {
      return res.status(400).json({ success: false, message: 'Missing Razorpay payment verification fields.' });
    }

    const expected = crypto
      .createHmac('sha256', keySecret)
      .update(`${rzpOrderId}|${rzpPaymentId}`)
      .digest('hex');

    if (expected !== rzpSignature) {
      return res.status(400).json({ success: false, message: 'Invalid payment signature.' });
    }

    await executeTransaction(async (conn) => {
      const [payRows] = await conn.execute(
        'SELECT * FROM payments WHERE razorpay_order_id = ? LIMIT 1 FOR UPDATE',
        [rzpOrderId],
      );
      if (payRows.length) {
        const payment = payRows[0];
        await conn.execute(
          `UPDATE payments SET status = 'paid', razorpay_payment_id = ? WHERE id = ?`,
          [rzpPaymentId, payment.id],
        );

        if (purpose === 'subscription' || payment.purpose === 'subscription') {
          const targetPlanId = Number(planId);
          if (targetPlanId) {
            await conn.execute(
              `UPDATE subscriptions SET status = 'cancelled' WHERE user_id = ? AND status = 'active'`,
              [req.user.id],
            );
            await conn.execute(
              `INSERT INTO subscriptions (user_id, plan_id, razorpay_subscription_id, status, starts_at, ends_at)
               VALUES (?, ?, ?, 'active', NOW(), DATE_ADD(NOW(), INTERVAL 30 DAY))`,
              [req.user.id, targetPlanId, rzpPaymentId],
            );
          }
        } else {
          await conn.execute(
            `UPDATE orders SET status = 'paid', payment_method = 'razorpay' WHERE payment_id = ?`,
            [payment.id],
          );
          await conn.execute(
            `UPDATE listing_holds lh
             JOIN order_items oi ON oi.hold_id = lh.id
             JOIN orders o ON o.id = oi.order_id
             SET lh.status = 'completed'
             WHERE o.payment_id = ?`,
            [payment.id],
          );
          await conn.execute(
            `DELETE ci
             FROM cart_items ci
             JOIN carts c ON c.id = ci.cart_id
             JOIN order_items oi ON oi.listing_id = ci.listing_id
             JOIN orders o ON o.id = oi.order_id
             WHERE c.user_id = ? AND o.payment_id = ? AND o.source = 'cart'`,
            [req.user.id, payment.id],
          );
        }
      }
    });

    res.status(200).json({
      success: true,
      message: purpose === 'subscription' ? 'Subscription payment verified and activated!' : 'Payment verified successfully!',
    });
  } catch (error) {
    next(error);
  }
});

// GET /api/admin/plans (admin)
router.get('/admin/plans', authenticateAdmin, requirePermission('settings.manage'), async (_req, res, next) => {
  try {
    const rows = await executeQuery(
      `SELECT p.*,
              (SELECT COUNT(*) FROM subscriptions s
               WHERE s.plan_id = p.id AND s.status = 'active'
                 AND (s.ends_at IS NULL OR s.ends_at > NOW())) AS active_subscribers
       FROM plans p
       ORDER BY p.price ASC`,
    );
    res.status(200).json({ success: true, message: 'Plans fetched.', data: rows });
  } catch (error) {
    next(error);
  }
});

router.post('/admin/plans', authenticateAdmin, requirePermission('settings.manage'), async (req, res, next) => {
  try {
    const name = typeof req.body.name === 'string' ? req.body.name.trim() : '';
    const price = Number(req.body.price);
    const postingLimit = Number(req.body.posting_limit);
    const isActive = req.body.is_active === undefined ? true : req.body.is_active;

    if (
      !name ||
      name.length > 40 ||
      !Number.isFinite(price) ||
      price < 0 ||
      !Number.isInteger(postingLimit) ||
      postingLimit < 1 ||
      typeof isActive !== 'boolean'
    ) {
      return res.status(400).json({
        success: false,
        message: 'Provide a plan name, non-negative price, positive listing limit, and valid active status.',
      });
    }

    const result = await executeQuery(
      'INSERT INTO plans (name, price, posting_limit, is_active) VALUES (?, ?, ?, ?)',
      [name, price, postingLimit, isActive ? 1 : 0],
    );

    res.status(201).json({
      success: true,
      message: 'Subscription plan created.',
      data: {
        id: result.insertId,
        name,
        price,
        posting_limit: postingLimit,
        is_active: isActive,
        active_subscribers: 0,
      },
    });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ success: false, message: 'A plan with this name already exists.' });
    }
    next(error);
  }
});

// GET /api/admin/subscribers (admin)
router.get('/admin/subscribers', authenticateAdmin, requirePermission('settings.manage'), async (_req, res, next) => {
  try {
    const rows = await executeQuery(
      `SELECT s.*, u.name AS user_name, u.mobile AS user_mobile, u.email AS user_email,
              p.name AS plan_name, p.price AS plan_price, p.posting_limit
       FROM subscriptions s
       JOIN users u ON u.id = s.user_id
       JOIN plans p ON p.id = s.plan_id
       ORDER BY s.id DESC`,
    );
    res.status(200).json({ success: true, message: 'Subscribers fetched.', data: rows });
  } catch (error) {
    next(error);
  }
});

export default router;
