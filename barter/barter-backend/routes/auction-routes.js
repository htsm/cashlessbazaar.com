import express from 'express';
import { authenticateUser } from '../middleware/auth-middleware.js';
import { executeQuery, executeTransaction } from '../services/mysql-services.js';
import { maskBidderName, recordAuctionNotification } from '../services/auction-service.js';

const router = express.Router();

// GET /api/auctions/listing/:listingId (public)
router.get('/listing/:listingId', async (req, res, next) => {
  try {
    const listingId = Number(req.params.listingId);
    const rows = await executeQuery(
      `SELECT a.*, l.user_id AS seller_id, l.title AS listing_title
       FROM auctions a
       JOIN listings l ON l.id = a.listing_id
       WHERE a.listing_id = ? LIMIT 1`,
      [listingId],
    );
    if (!rows.length) {
      return res.status(200).json({ success: true, message: 'No auction for this listing.', data: null });
    }
    const auction = rows[0];
    const bidRows = await executeQuery(
      `SELECT b.id, b.user_id, b.amount, b.status, b.is_auto_bid, b.created_at, u.name AS bidder_name
       FROM bids b
       JOIN users u ON u.id = b.user_id
       WHERE b.auction_id = ?
       ORDER BY b.amount DESC, b.id DESC LIMIT 25`,
      [auction.id],
    );
    const bids = bidRows.map((b, idx) => ({
      id: b.id,
      amount: b.amount,
      status: b.status,
      is_auto_bid: Boolean(b.is_auto_bid),
      created_at: b.created_at,
      sequence: bidRows.length - idx,
      bidder_label: maskBidderName(b.bidder_name, b.user_id),
      is_highest: idx === 0,
    }));

    const countRows = await executeQuery(
      'SELECT COUNT(*) AS total_bids FROM bids WHERE auction_id = ?',
      [auction.id],
    );

    res.status(200).json({
      success: true,
      message: 'Auction fetched.',
      data: {
        ...auction,
        bid_count: Number(countRows[0]?.total_bids || auction.bid_count || 0),
        server_time: new Date().toISOString(),
        bids,
      },
    });
  } catch (error) {
    next(error);
  }
});

// GET /api/auctions/:auctionId/bids (public - full anonymized bid history)
router.get('/:auctionId/bids', async (req, res, next) => {
  try {
    const auctionId = Number(req.params.auctionId);
    const rows = await executeQuery(
      `SELECT b.id, b.user_id, b.amount, b.status, b.is_auto_bid, b.created_at, u.name AS bidder_name
       FROM bids b
       JOIN users u ON u.id = b.user_id
       WHERE b.auction_id = ?
       ORDER BY b.created_at DESC, b.id DESC`,
      [auctionId],
    );
    const maxAmount = rows.reduce((max, r) => Math.max(max, Number(r.amount)), 0);
    const data = rows.map((b, idx) => ({
      id: b.id,
      amount: b.amount,
      status: b.status,
      is_auto_bid: Boolean(b.is_auto_bid),
      created_at: b.created_at,
      sequence: rows.length - idx,
      bidder_label: maskBidderName(b.bidder_name, b.user_id),
      is_highest: Number(b.amount) === maxAmount && maxAmount > 0,
    }));
    res.status(200).json({ success: true, message: 'Bid history fetched.', data });
  } catch (error) {
    next(error);
  }
});

// GET /api/auctions/seller-bids (auth) -> seller's auction products with latest bid per user
router.get('/seller-bids', authenticateUser, async (req, res, next) => {
  try {
    const auctions = await executeQuery(
      `SELECT a.*, l.title,
              (SELECT li.image_url FROM listing_images li WHERE li.listing_id = l.id ORDER BY li.is_primary DESC, li.id ASC LIMIT 1) AS primary_image,
              (SELECT COUNT(*) FROM bids b WHERE b.auction_id = a.id) AS total_bids,
              wu.name AS winner_name
       FROM auctions a
       JOIN listings l ON l.id = a.listing_id
       LEFT JOIN users wu ON wu.id = a.winner_id
       WHERE l.user_id = ? AND l.deleted_at IS NULL
       ORDER BY a.id DESC`,
      [req.user.id],
    );

    const results = [];
    for (const auction of auctions) {
      const bids = await executeQuery(
        `SELECT b.id, b.user_id, b.amount, b.status, b.created_at, u.name AS bidder_name, u.mobile AS bidder_mobile
         FROM bids b
         JOIN users u ON u.id = b.user_id
         INNER JOIN (
           SELECT MAX(id) AS latest_id
           FROM bids
           WHERE auction_id = ?
           GROUP BY user_id
         ) latest ON latest.latest_id = b.id
         ORDER BY b.amount DESC`,
        [auction.id],
      );
      results.push({ ...auction, bid_count: Number(auction.total_bids || 0), bids });
    }

    res.status(200).json({ success: true, message: 'Seller auction bids fetched.', data: results });
  } catch (error) {
    next(error);
  }
});

// POST /api/auctions/:auctionId/bids/:bidId/approve (auth - seller approves winning bid)
router.post('/:auctionId/bids/:bidId/approve', authenticateUser, async (req, res, next) => {
  try {
    const auctionId = Number(req.params.auctionId);
    const bidId = Number(req.params.bidId);

    await executeTransaction(async (conn) => {
      const [rows] = await conn.execute(
        `SELECT a.id, l.user_id AS seller_id, l.title AS listing_title
         FROM auctions a JOIN listings l ON l.id = a.listing_id
         WHERE a.id = ? LIMIT 1 FOR UPDATE`,
        [auctionId],
      );
      if (!rows.length || rows[0].seller_id !== req.user.id) {
        const err = new Error('Auction not found or not authorized.');
        err.statusCode = 403;
        throw err;
      }

      const [bidRows] = await conn.execute(
        'SELECT id, user_id, amount FROM bids WHERE id = ? AND auction_id = ? LIMIT 1',
        [bidId, auctionId],
      );
      if (!bidRows.length) {
        const err = new Error('Bid not found.');
        err.statusCode = 404;
        throw err;
      }
      const winningBid = bidRows[0];

      const [stock] = await conn.execute(
        `SELECT l.listing_id, COALESCE(pd.quantity, 0) AS quantity
         FROM auctions l LEFT JOIN product_details pd ON pd.listing_id = l.listing_id
         WHERE l.id = ? FOR UPDATE`, [auctionId],
      );
      if (stock[0] && Number(stock[0].quantity) < 1) {
        const err = new Error('This auction product is out of stock.'); err.statusCode = 409; throw err;
      }
      await conn.execute(
        `UPDATE product_details pd JOIN auctions a ON a.listing_id = pd.listing_id
         SET pd.quantity = pd.quantity - 1 WHERE a.id = ? AND pd.quantity > 0`, [auctionId],
      );

      await conn.execute(`UPDATE bids SET status = 'unpaid' WHERE auction_id = ? AND id != ?`, [auctionId, bidId]);
      await conn.execute(`UPDATE bids SET status = 'won' WHERE id = ?`, [bidId]);
      await conn.execute(
        `UPDATE auctions
         SET status = 'awaiting_payment',
             winner_id = ?,
             final_amount = ?,
             current_amount = ?,
             current_bidder_id = ?,
             ended_at = NOW()
         WHERE id = ?`,
        [winningBid.user_id, winningBid.amount, winningBid.amount, winningBid.user_id, auctionId],
      );

      await recordAuctionNotification(conn, {
        auctionId,
        userId: winningBid.user_id,
        eventType: 'auction_won',
        title: `Your bid was approved for ${rows[0].listing_title}!`,
        data: { final_amount: winningBid.amount },
      });
    });

    res.status(200).json({ success: true, message: 'Bid approved successfully.' });
  } catch (error) {
    next(error);
  }
});

// GET /api/auctions/my-bids (auth)
router.get('/my-bids', authenticateUser, async (req, res, next) => {
  try {
    const rows = await executeQuery(
      `SELECT b.id, b.amount, b.status, b.created_at,
              a.id AS auction_id, a.listing_id, a.current_amount, a.current_bidder_id,
              a.ends_at, a.status AS auction_status, a.winner_id,
              l.title
       FROM bids b
       JOIN auctions a ON a.id = b.auction_id
       JOIN listings l ON l.id = a.listing_id
       WHERE b.user_id = ?
       ORDER BY b.id DESC`,
      [req.user.id],
    );
    const enriched = rows.map((r) => ({
      ...r,
      is_leading:
        Number(r.current_bidder_id) === Number(req.user.id) &&
        Number(r.amount) === Number(r.current_amount),
    }));
    res.status(200).json({ success: true, message: 'My bids fetched.', data: enriched });
  } catch (error) {
    next(error);
  }
});

// POST /api/auctions (auth) -> create or update auction for a user's listing
router.post('/', authenticateUser, async (req, res, next) => {
  try {
    const listingId = Number(req.body.listing_id);
    const baseAmount = Number(req.body.base_amount);
    const incrementAmount = Number(req.body.increment_amount) || 100;
    const reservePrice =
      req.body.reserve_price !== undefined && req.body.reserve_price !== '' && req.body.reserve_price !== null
        ? Number(req.body.reserve_price)
        : null;
    const buyNowPrice =
      req.body.buy_now_price !== undefined && req.body.buy_now_price !== '' && req.body.buy_now_price !== null
        ? Number(req.body.buy_now_price)
        : null;
    const autoExtendEnabled = Boolean(req.body.auto_extend_enabled) ? 1 : 0;
    const autoExtendMinutes = Math.max(1, Number(req.body.auto_extend_minutes) || 2);
    const startsAt = req.body.starts_at;
    const endsAt = req.body.ends_at;

    if (!listingId || !baseAmount || !startsAt || !endsAt) {
      return res.status(400).json({
        success: false,
        message: 'listing_id, base_amount, starts_at, and ends_at are required.',
      });
    }
    if (baseAmount <= 0) {
      return res.status(400).json({ success: false, message: 'Starting price must be greater than zero.' });
    }
    if (incrementAmount <= 0) {
      return res.status(400).json({ success: false, message: 'Minimum bid increment must be greater than zero.' });
    }
    const startMs = new Date(startsAt).getTime();
    const endMs = new Date(endsAt).getTime();
    if (!Number.isFinite(startMs) || !Number.isFinite(endMs) || endMs <= startMs) {
      return res.status(400).json({ success: false, message: 'End date/time must be later than start date/time.' });
    }
    if (reservePrice !== null && reservePrice < baseAmount) {
      return res.status(400).json({ success: false, message: 'Reserve price cannot be below starting price.' });
    }
    if (buyNowPrice !== null && buyNowPrice <= baseAmount) {
      return res.status(400).json({ success: false, message: 'Buy Now price must be greater than starting price.' });
    }

    const listings = await executeQuery(
      'SELECT id, user_id FROM listings WHERE id = ? AND deleted_at IS NULL LIMIT 1',
      [listingId],
    );
    if (!listings.length || listings[0].user_id !== req.user.id) {
      return res.status(404).json({ success: false, message: 'Listing not found.' });
    }

    // Lock critical edits if bidding has already started
    const existing = await executeQuery('SELECT id FROM auctions WHERE listing_id = ? LIMIT 1', [listingId]);
    if (existing.length) {
      const bidCountRows = await executeQuery(
        'SELECT COUNT(*) AS cnt FROM bids WHERE auction_id = ?',
        [existing[0].id],
      );
      if (Number(bidCountRows[0]?.cnt || 0) > 0) {
        return res.status(400).json({
          success: false,
          message: 'Cannot modify critical auction settings after bidding has started.',
        });
      }
    }

    const status = startMs > Date.now() ? 'scheduled' : 'live';

    await executeQuery(
      `INSERT INTO auctions (
         listing_id, base_amount, increment_amount, reserve_price, buy_now_price,
         auto_extend_enabled, auto_extend_minutes, starts_at, ends_at, status
       )
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE
         base_amount = VALUES(base_amount),
         increment_amount = VALUES(increment_amount),
         reserve_price = VALUES(reserve_price),
         buy_now_price = VALUES(buy_now_price),
         auto_extend_enabled = VALUES(auto_extend_enabled),
         auto_extend_minutes = VALUES(auto_extend_minutes),
         starts_at = VALUES(starts_at),
         ends_at = VALUES(ends_at),
         status = VALUES(status)`,
      [
        listingId,
        baseAmount,
        incrementAmount,
        reservePrice,
        buyNowPrice,
        autoExtendEnabled,
        autoExtendMinutes,
        startsAt,
        endsAt,
        status,
      ],
    );

    res.status(201).json({ success: true, message: 'Auction saved.', data: { status } });
  } catch (error) {
    next(error);
  }
});

// POST /api/auctions/:auctionId/bids (auth)
router.post('/:auctionId/bids', authenticateUser, async (req, res, next) => {
  try {
    const auctionId = Number(req.params.auctionId);
    const amount = Number(req.body.amount);

    const result = await executeTransaction(async (conn) => {
      const [rows] = await conn.execute(
        `SELECT a.*, l.user_id AS seller_id, l.title AS listing_title
         FROM auctions a
         JOIN listings l ON l.id = a.listing_id
         WHERE a.id = ? FOR UPDATE`,
        [auctionId],
      );
      if (!rows.length) {
        const err = new Error('Auction not found.');
        err.statusCode = 404;
        throw err;
      }
      const auction = rows[0];

      if (Number(auction.seller_id) === Number(req.user.id)) {
        const err = new Error('You cannot bid on your own listing.');
        err.statusCode = 403;
        throw err;
      }
      if (auction.status !== 'live') {
        const err = new Error(`Auction is not live (current status: ${auction.status}).`);
        err.statusCode = 400;
        throw err;
      }
      const now = Date.now();
      if (auction.starts_at && new Date(auction.starts_at).getTime() > now) {
        const err = new Error('Auction has not started yet.');
        err.statusCode = 400;
        throw err;
      }
      if (auction.ends_at && new Date(auction.ends_at).getTime() <= now) {
        const err = new Error('Auction has already ended.');
        err.statusCode = 400;
        throw err;
      }

      const increment = Number(auction.increment_amount || 100);
      const anchor = auction.current_amount ? Number(auction.current_amount) : Number(auction.base_amount);
      const minBid = auction.current_amount ? anchor + increment : anchor;

      if (!amount || amount < minBid) {
        const err = new Error(`Bid must be at least ₹${minBid}.`);
        err.statusCode = 400;
        throw err;
      }
      if ((amount - anchor) % increment !== 0) {
        const err = new Error(`Bid must increase in multiples of ₹${increment} (e.g. ₹${minBid}, ₹${minBid + increment}).`);
        err.statusCode = 400;
        throw err;
      }

      const previousBidderId = auction.current_bidder_id;

      const [bidRes] = await conn.execute(
        `INSERT INTO bids (auction_id, user_id, amount, status) VALUES (?, ?, ?, 'active')`,
        [auctionId, req.user.id, amount],
      );

      // Anti-sniping: extend ends_at if bid arrives within closing window
      let extended = false;
      if (auction.auto_extend_enabled && auction.ends_at) {
        const remainingMs = new Date(auction.ends_at).getTime() - now;
        const extMinutes = Number(auction.auto_extend_minutes || 2);
        if (remainingMs > 0 && remainingMs <= extMinutes * 60000) {
          await conn.execute(
            `UPDATE auctions
             SET current_amount = ?,
                 current_bidder_id = ?,
                 bid_count = bid_count + 1,
                 ends_at = DATE_ADD(ends_at, INTERVAL ? MINUTE)
             WHERE id = ?`,
            [amount, req.user.id, extMinutes, auctionId],
          );
          extended = true;
        }
      }

      if (!extended) {
        await conn.execute(
          `UPDATE auctions
           SET current_amount = ?,
               current_bidder_id = ?,
               bid_count = bid_count + 1
           WHERE id = ?`,
          [amount, req.user.id, auctionId],
        );
      }

      // Notify seller & previous highest bidder
      await recordAuctionNotification(conn, {
        auctionId,
        userId: auction.seller_id,
        eventType: `new_bid_${bidRes.insertId}`,
        title: `New bid of ₹${amount} on ${auction.listing_title}`,
        data: { amount },
      });
      if (previousBidderId && Number(previousBidderId) !== Number(req.user.id)) {
        await recordAuctionNotification(conn, {
          auctionId,
          userId: previousBidderId,
          eventType: `outbid_${bidRes.insertId}`,
          title: `You have been outbid on ${auction.listing_title}`,
          data: { amount },
        });
      }

      return { id: bidRes.insertId, amount, extended };
    });

    res.status(201).json({
      success: true,
      message: result.extended
        ? 'Bid placed! Auction time extended due to anti-sniping.'
        : 'Bid placed successfully.',
      data: result,
    });
  } catch (error) {
    next(error);
  }
});

// POST /api/auctions/:auctionId/buy-now (auth)
router.post('/:auctionId/buy-now', authenticateUser, async (req, res, next) => {
  try {
    const auctionId = Number(req.params.auctionId);

    const result = await executeTransaction(async (conn) => {
      const [rows] = await conn.execute(
        `SELECT a.*, l.user_id AS seller_id, l.title AS listing_title
         FROM auctions a
         JOIN listings l ON l.id = a.listing_id
         WHERE a.id = ? FOR UPDATE`,
        [auctionId],
      );
      if (!rows.length) {
        const err = new Error('Auction not found.');
        err.statusCode = 404;
        throw err;
      }
      const auction = rows[0];
      if (!auction.buy_now_price || Number(auction.buy_now_price) <= 0) {
        const err = new Error('Buy Now is not enabled for this auction.');
        err.statusCode = 400;
        throw err;
      }
      if (auction.status !== 'live') {
        const err = new Error('Auction is no longer available for Buy Now.');
        err.statusCode = 400;
        throw err;
      }
      if (Number(auction.seller_id) === Number(req.user.id)) {
        const err = new Error('You cannot buy your own listing.');
        err.statusCode = 403;
        throw err;
      }

      const buyNowPrice = Number(auction.buy_now_price);
      await conn.execute(`UPDATE bids SET status = 'unpaid' WHERE auction_id = ?`, [auctionId]);
      await conn.execute(
        `UPDATE auctions
         SET status = 'awaiting_payment',
             winner_id = ?,
             final_amount = ?,
             current_amount = ?,
             current_bidder_id = ?,
             ended_at = NOW()
         WHERE id = ?`,
        [req.user.id, buyNowPrice, buyNowPrice, req.user.id, auctionId],
      );

      const [payRes] = await conn.execute(
        `INSERT INTO payments (user_id, purpose, amount, currency, status)
         VALUES (?, 'order', ?, 'INR', 'created')`,
        [req.user.id, buyNowPrice],
      );
      const feeRate = 2.0;
      const feeAmount = Number(((buyNowPrice * feeRate) / 100).toFixed(2));
      const [orderRes] = await conn.execute(
        `INSERT INTO orders (buyer_id, seller_id, payment_id, source, payment_method, total, fee_rate, fee_amount, status)
         VALUES (?, ?, ?, 'auction', 'cod', ?, ?, ?, 'pending_payment')`,
        [req.user.id, auction.seller_id, payRes.insertId, buyNowPrice, feeRate, feeAmount],
      );
      await conn.execute(
        `INSERT INTO order_items (order_id, listing_id, title, unit_price, quantity)
         VALUES (?, ?, ?, ?, 1)`,
        [orderRes.insertId, auction.listing_id, auction.listing_title, buyNowPrice],
      );

      await recordAuctionNotification(conn, {
        auctionId,
        userId: auction.seller_id,
        eventType: 'buy_now_seller',
        title: `${auction.listing_title} was purchased via Buy Now (₹${buyNowPrice})`,
        data: { order_id: orderRes.insertId },
      });

      return { order_id: orderRes.insertId, amount: buyNowPrice };
    });

    res.status(201).json({
      success: true,
      message: 'Purchased via Buy Now! Order created.',
      data: result,
    });
  } catch (error) {
    next(error);
  }
});

// POST /api/auctions/:auctionId/cancel (auth - seller cancels auction)
router.post('/:auctionId/cancel', authenticateUser, async (req, res, next) => {
  try {
    const auctionId = Number(req.params.auctionId);
    const reason = String(req.body.reason || 'Cancelled by seller').trim();

    await executeTransaction(async (conn) => {
      const [rows] = await conn.execute(
        `SELECT a.id, a.status, l.user_id AS seller_id
         FROM auctions a
         JOIN listings l ON l.id = a.listing_id
         WHERE a.id = ? FOR UPDATE`,
        [auctionId],
      );
      if (!rows.length || Number(rows[0].seller_id) !== Number(req.user.id)) {
        const err = new Error('Auction not found or not authorized.');
        err.statusCode = 403;
        throw err;
      }
      if (['completed', 'sold', 'cancelled'].includes(rows[0].status)) {
        const err = new Error(`Auction cannot be cancelled from status ${rows[0].status}.`);
        err.statusCode = 400;
        throw err;
      }
      await conn.execute(
        `UPDATE auctions SET status = 'cancelled', cancelled_reason = ?, ended_at = NOW() WHERE id = ?`,
        [reason, auctionId],
      );
    });

    res.status(200).json({ success: true, message: 'Auction cancelled.' });
  } catch (error) {
    next(error);
  }
});

// POST /api/auctions/:auctionId/relist (auth - seller relists unsold/cancelled auction)
router.post('/:auctionId/relist', authenticateUser, async (req, res, next) => {
  try {
    const auctionId = Number(req.params.auctionId);
    const rows = await executeQuery(
      `SELECT a.id, a.status, l.user_id AS seller_id
       FROM auctions a
       JOIN listings l ON l.id = a.listing_id
       WHERE a.id = ? LIMIT 1`,
      [auctionId],
    );
    if (!rows.length || Number(rows[0].seller_id) !== Number(req.user.id)) {
      return res.status(403).json({ success: false, message: 'Auction not found or not authorized.' });
    }
    if (!['unsold', 'cancelled', 'failed', 'winner_defaulted'].includes(rows[0].status)) {
      return res.status(400).json({ success: false, message: 'Only unsold or cancelled auctions can be relisted.' });
    }

    await executeQuery(
      `UPDATE auctions
       SET status = 'live',
           starts_at = NOW(),
           ends_at = DATE_ADD(NOW(), INTERVAL 7 DAY),
           current_amount = NULL,
           current_bidder_id = NULL,
           winner_id = NULL,
           final_amount = NULL,
           ended_at = NULL,
           cancelled_reason = NULL
       WHERE id = ?`,
      [auctionId],
    );

    res.status(200).json({ success: true, message: 'Auction relisted for 7 days.' });
  } catch (error) {
    next(error);
  }
});

export default router;
