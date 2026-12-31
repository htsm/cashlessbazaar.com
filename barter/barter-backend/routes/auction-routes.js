import express from 'express';
import { authenticateUser } from '../middleware/auth-middleware.js';
import { executeQuery, executeTransaction } from '../services/mysql-services.js';

const router = express.Router();

// GET /api/auctions/listing/:listingId (public)
router.get('/listing/:listingId', async (req, res, next) => {
  try {
    const listingId = Number(req.params.listingId);
    const rows = await executeQuery(
      'SELECT * FROM auctions WHERE listing_id = ? LIMIT 1',
      [listingId],
    );
    if (!rows.length) {
      return res.status(200).json({ success: true, message: 'No auction for this listing.', data: null });
    }
    const auction = rows[0];
    const bids = await executeQuery(
      `SELECT b.id, b.amount, b.status, b.created_at, u.name AS bidder_name
       FROM bids b JOIN users u ON u.id = b.user_id
       WHERE b.auction_id = ?
       ORDER BY b.amount DESC LIMIT 10`,
      [auction.id],
    );
    res.status(200).json({ success: true, message: 'Auction fetched.', data: { ...auction, bids } });
  } catch (error) {
    next(error);
  }
});

// GET /api/auctions/seller-bids (auth) -> seller's auction products with latest bid per user
router.get('/seller-bids', authenticateUser, async (req, res, next) => {
  try {
    const auctions = await executeQuery(
      `SELECT a.id, a.listing_id, a.base_amount, a.increment_amount, a.current_amount,
              a.starts_at, a.ends_at, a.status, l.title
       FROM auctions a
       JOIN listings l ON l.id = a.listing_id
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
      results.push({ ...auction, bids });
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
        `SELECT a.id, l.user_id AS seller_id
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

      await conn.execute(`UPDATE bids SET status = 'unpaid' WHERE auction_id = ? AND id != ?`, [auctionId, bidId]);
      await conn.execute(`UPDATE bids SET status = 'won' WHERE id = ?`, [bidId]);
      await conn.execute(
        `UPDATE auctions SET status = 'awaiting_payment', current_amount = ?, current_bidder_id = ? WHERE id = ?`,
        [winningBid.amount, winningBid.user_id, auctionId],
      );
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
              a.id AS auction_id, a.listing_id, a.current_amount, a.ends_at, a.status AS auction_status,
              l.title
       FROM bids b
       JOIN auctions a ON a.id = b.auction_id
       JOIN listings l ON l.id = a.listing_id
       WHERE b.user_id = ?
       ORDER BY b.id DESC`,
      [req.user.id],
    );
    res.status(200).json({ success: true, message: 'My bids fetched.', data: rows });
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
    const startsAt = req.body.starts_at;
    const endsAt = req.body.ends_at;

    if (!listingId || !baseAmount || !startsAt || !endsAt) {
      return res.status(400).json({
        success: false,
        message: 'listing_id, base_amount, starts_at, and ends_at are required.',
      });
    }

    const listings = await executeQuery(
      'SELECT id, user_id FROM listings WHERE id = ? AND deleted_at IS NULL LIMIT 1',
      [listingId],
    );
    if (!listings.length || listings[0].user_id !== req.user.id) {
      return res.status(404).json({ success: false, message: 'Listing not found.' });
    }

    await executeQuery(
      `INSERT INTO auctions (listing_id, base_amount, increment_amount, starts_at, ends_at, status)
       VALUES (?, ?, ?, ?, ?, 'live')
       ON DUPLICATE KEY UPDATE
         base_amount = VALUES(base_amount),
         increment_amount = VALUES(increment_amount),
         starts_at = VALUES(starts_at),
         ends_at = VALUES(ends_at)`,
      [listingId, baseAmount, incrementAmount, startsAt, endsAt],
    );

    res.status(201).json({ success: true, message: 'Auction saved.' });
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
      const [rows] = await conn.execute('SELECT * FROM auctions WHERE id = ? FOR UPDATE', [auctionId]);
      if (!rows.length) {
        const err = new Error('Auction not found.');
        err.statusCode = 404;
        throw err;
      }
      const auction = rows[0];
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

      const [bidRes] = await conn.execute(
        `INSERT INTO bids (auction_id, user_id, amount, status) VALUES (?, ?, ?, 'active')`,
        [auctionId, req.user.id, amount],
      );
      await conn.execute(
        `UPDATE auctions SET current_amount = ?, current_bidder_id = ? WHERE id = ?`,
        [amount, req.user.id, auctionId],
      );
      return { id: bidRes.insertId, amount };
    });

    res.status(201).json({ success: true, message: 'Bid placed successfully.', data: result });
  } catch (error) {
    next(error);
  }
});

export default router;
