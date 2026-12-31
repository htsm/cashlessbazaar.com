import express from 'express';
import { authenticateUser } from '../middleware/auth-middleware.js';
import { executeQuery } from '../services/mysql-services.js';

const router = express.Router();

// GET /api/plans (public)
router.get('/', async (_req, res, next) => {
  try {
    const plans = await executeQuery(
      'SELECT id, name, price, posting_limit, is_active FROM plans WHERE is_active = 1 ORDER BY price ASC',
    );
    res.status(200).json({ success: true, message: 'Plans fetched.', data: plans });
  } catch (error) {
    next(error);
  }
});

// GET /api/plans/me (auth)
router.get('/me', authenticateUser, async (req, res, next) => {
  try {
    const subs = await executeQuery(
      `SELECT s.*, p.name AS plan_name, p.price, p.posting_limit
       FROM subscriptions s
       JOIN plans p ON p.id = s.plan_id
       WHERE s.user_id = ? AND s.status = 'active'
       ORDER BY s.id DESC LIMIT 1`,
      [req.user.id],
    );

    let currentPlan = subs[0] || null;
    if (!currentPlan) {
      const free = await executeQuery('SELECT id, name, price, posting_limit FROM plans WHERE price = 0 LIMIT 1');
      if (free.length) {
        currentPlan = {
          plan_id: free[0].id,
          plan_name: free[0].name,
          price: free[0].price,
          posting_limit: free[0].posting_limit,
          status: 'active',
        };
      }
    }

    const usageRows = await executeQuery(
      `SELECT COUNT(*) AS used_count FROM listings WHERE user_id = ? AND deleted_at IS NULL`,
      [req.user.id],
    );
    const usedCount = Number(usageRows[0]?.used_count || 0);
    const limit = Number(currentPlan?.posting_limit || 1);

    res.status(200).json({
      success: true,
      message: 'Membership status fetched.',
      data: {
        plan: currentPlan,
        used_count: usedCount,
        posting_limit: limit,
        remaining: Math.max(0, limit - usedCount),
      },
    });
  } catch (error) {
    next(error);
  }
});

// POST /api/plans/subscribe (auth - dev/test-safe upgrade)
router.post('/subscribe', authenticateUser, async (req, res, next) => {
  try {
    const planId = Number(req.body.plan_id);
    const plans = await executeQuery('SELECT * FROM plans WHERE id = ? AND is_active = 1 LIMIT 1', [planId]);
    if (!plans.length) {
      return res.status(404).json({ success: false, message: 'Plan not found.' });
    }
    const plan = plans[0];

    await executeQuery(`UPDATE subscriptions SET status = 'cancelled' WHERE user_id = ? AND status = 'active'`, [req.user.id]);
    await executeQuery(
      `INSERT INTO subscriptions (user_id, plan_id, status, starts_at, ends_at)
       VALUES (?, ?, 'active', NOW(), DATE_ADD(NOW(), INTERVAL 30 DAY))`,
      [req.user.id, planId],
    );

    res.status(201).json({
      success: true,
      message: `Upgraded to ${plan.name} plan.`,
      data: plan,
    });
  } catch (error) {
    next(error);
  }
});

export default router;
