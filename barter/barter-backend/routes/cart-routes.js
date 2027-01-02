import express from 'express';
import { authenticateUser } from '../middleware/auth-middleware.js';
import { executeQuery, executeTransaction } from '../services/mysql-services.js';

const router = express.Router();
router.use(authenticateUser);

const getOrCreateCart = async (userId) => {
  const existing = await executeQuery('SELECT id FROM carts WHERE user_id = ? LIMIT 1', [userId]);
  if (existing.length) return existing[0].id;
  const result = await executeQuery('INSERT INTO carts (user_id) VALUES (?)', [userId]);
  return result.insertId;
};

// GET /api/cart
router.get('/', async (req, res, next) => {
  try {
    const cartId = await getOrCreateCart(req.user.id);
    const items = await executeQuery(
      `SELECT ci.id, ci.listing_id, ci.quantity, l.title,
              COALESCE(
                (SELECT b.amount FROM auctions a JOIN bids b ON b.auction_id = a.id
                 WHERE a.listing_id = l.id AND b.user_id = ? AND b.status = 'won'
                 ORDER BY b.id DESC LIMIT 1),
                l.price
              ) AS price,
              l.currency, l.user_id AS seller_id,
              l.listing_type, l.status,
              (SELECT li.image_url FROM listing_images li WHERE li.listing_id = l.id ORDER BY li.is_primary DESC, li.order_no ASC, li.id ASC LIMIT 1) AS primary_image
       FROM cart_items ci
       JOIN listings l ON l.id = ci.listing_id
       WHERE ci.cart_id = ? AND l.deleted_at IS NULL
       ORDER BY ci.id DESC`,
      [req.user.id, cartId],
    );

    const total = items.reduce((sum, item) => (
      item.status === 'approved'
        ? sum + Number(item.price || 0) * Number(item.quantity || 1)
        : sum
    ), 0);

    res.status(200).json({
      success: true,
      message: 'Cart fetched successfully.',
      data: { cart_id: cartId, items, total },
    });
  } catch (error) {
    next(error);
  }
});

// POST /api/cart/items
router.post('/items', async (req, res, next) => {
  try {
    const listingId = Number(req.body.listing_id);
    const quantity = Math.max(1, Number(req.body.quantity) || 1);

    if (!listingId) {
      return res.status(400).json({ success: false, message: 'Valid listing_id is required.' });
    }

    const listings = await executeQuery(
      `SELECT id, user_id, status FROM listings WHERE id = ? AND deleted_at IS NULL LIMIT 1`,
      [listingId],
    );

    if (!listings.length || listings[0].status !== 'approved') {
      return res.status(404).json({ success: false, message: 'Approved listing not found.' });
    }
    if (listings[0].user_id === req.user.id) {
      return res.status(400).json({ success: false, message: 'You cannot add your own listing to cart.' });
    }

    const cartId = await getOrCreateCart(req.user.id);
    await executeQuery(
      `INSERT INTO cart_items (cart_id, listing_id, quantity)
       VALUES (?, ?, ?)
       ON DUPLICATE KEY UPDATE quantity = quantity + VALUES(quantity)`,
      [cartId, listingId, quantity],
    );

    res.status(201).json({ success: true, message: 'Added to cart.' });
  } catch (error) {
    next(error);
  }
});

// PATCH /api/cart/items/:listingId
router.patch('/items/:listingId', async (req, res, next) => {
  try {
    const listingId = Number(req.params.listingId);
    const quantity = Number(req.body.quantity);
    if (!quantity || quantity < 1) {
      return res.status(400).json({ success: false, message: 'Quantity must be at least 1.' });
    }

    const cartId = await getOrCreateCart(req.user.id);
    await executeQuery(
      'UPDATE cart_items SET quantity = ? WHERE cart_id = ? AND listing_id = ?',
      [quantity, cartId, listingId],
    );

    res.status(200).json({ success: true, message: 'Cart updated.' });
  } catch (error) {
    next(error);
  }
});

// DELETE /api/cart/items/:listingId
router.delete('/items/:listingId', async (req, res, next) => {
  try {
    const cartId = await getOrCreateCart(req.user.id);
    await executeQuery(
      'DELETE FROM cart_items WHERE cart_id = ? AND listing_id = ?',
      [cartId, Number(req.params.listingId)],
    );
    res.status(200).json({ success: true, message: 'Item removed from cart.' });
  } catch (error) {
    next(error);
  }
});

// POST /api/cart/checkout -> creates 15-min holds, orders, and a payment record
router.post('/checkout', async (req, res, next) => {
  try {
    const addressId = req.body.address_id ? Number(req.body.address_id) : null;

    const result = await executeTransaction(async (conn) => {
      const [carts] = await conn.execute('SELECT id FROM carts WHERE user_id = ? LIMIT 1', [req.user.id]);
      if (!carts.length) {
        const err = new Error('Your cart is empty.');
        err.statusCode = 400;
        throw err;
      }
      const cartId = carts[0].id;

      const [items] = await conn.execute(
        `SELECT ci.listing_id, ci.quantity, l.title,
                COALESCE(
                  (SELECT b.amount FROM auctions a JOIN bids b ON b.auction_id = a.id
                   WHERE a.listing_id = l.id AND b.user_id = ? AND b.status = 'won'
                   ORDER BY b.id DESC LIMIT 1),
                  l.price
                ) AS price,
                l.user_id AS seller_id
         FROM cart_items ci
         JOIN listings l ON l.id = ci.listing_id
         LEFT JOIN product_details pd ON pd.listing_id = l.id
         WHERE ci.cart_id = ? AND l.status = 'approved' AND l.deleted_at IS NULL
           AND (l.listing_type <> 'product' OR COALESCE(pd.quantity, 0) >= ci.quantity)`,
        [req.user.id, cartId],
      );

      if (!items.length) {
        const err = new Error('No available items in cart.');
        err.statusCode = 400;
        throw err;
      }

      const [feeRows] = await conn.execute(
        `SELECT setting_value FROM settings WHERE setting_key = 'platform_fee_percent' LIMIT 1`,
      );
      const [holdRows] = await conn.execute(
        `SELECT setting_value FROM settings WHERE setting_key = 'buy_hold_minutes' LIMIT 1`,
      );
      const feeRate = Number(feeRows[0]?.setting_value || 2);
      const holdMinutes = Number(holdRows[0]?.setting_value || 15);

      const grandTotal = items.reduce((s, i) => s + Number(i.price || 0) * Number(i.quantity || 1), 0);

      const [payRes] = await conn.execute(
        `INSERT INTO payments (user_id, purpose, amount, currency, razorpay_order_id, status)
         VALUES (?, 'order', ?, 'INR', ?, 'created')`,
        [req.user.id, grandTotal, `order_local_${Date.now()}`],
      );
      const paymentId = payRes.insertId;

      const createdOrders = [];
      for (const item of items) {
        if (Number(item.quantity) < 1) continue;
        await conn.execute(
          `UPDATE product_details pd JOIN listings l ON l.id = pd.listing_id
           SET pd.quantity = pd.quantity - ?
           WHERE pd.listing_id = ? AND l.listing_type = 'product' AND pd.quantity >= ?`,
          [item.quantity, item.listing_id, item.quantity],
        );
        const itemTotal = Number(item.price || 0) * Number(item.quantity || 1);
        const feeAmount = Number(((itemTotal * feeRate) / 100).toFixed(2));

        const [holdRes] = await conn.execute(
          `INSERT INTO listing_holds (listing_id, user_id, kind, quantity, status, expires_at)
           VALUES (?, ?, 'buy', ?, 'active', DATE_ADD(NOW(), INTERVAL ? MINUTE))`,
          [item.listing_id, req.user.id, item.quantity, holdMinutes],
        );

        const [orderRes] = await conn.execute(
          `INSERT INTO orders (buyer_id, seller_id, payment_id, address_id, source, total, fee_rate, fee_amount, status)
           VALUES (?, ?, ?, ?, 'cart', ?, ?, ?, 'pending_payment')`,
          [req.user.id, item.seller_id, paymentId, addressId, itemTotal, feeRate, feeAmount],
        );

        await conn.execute(
          `INSERT INTO order_items (order_id, listing_id, hold_id, title, unit_price, quantity)
           VALUES (?, ?, ?, ?, ?, ?)`,
          [orderRes.insertId, item.listing_id, holdRes.insertId, item.title, item.price, item.quantity],
        );

        createdOrders.push({ id: orderRes.insertId, total: itemTotal, expires_in_minutes: holdMinutes });
      }

      if (req.body.payment_method !== 'razorpay') {
        await conn.execute('DELETE FROM cart_items WHERE cart_id = ?', [cartId]);
      }

      return { payment_id: paymentId, total: grandTotal, hold_minutes: holdMinutes, orders: createdOrders };
    });

    res.status(201).json({
      success: true,
      message: 'Checkout created. Complete payment within 15 minutes.',
      data: result,
    });
  } catch (error) {
    next(error);
  }
});

export default router;
