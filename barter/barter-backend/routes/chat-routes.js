import express from 'express';
import { authenticateUser } from '../middleware/auth-middleware.js';
import { executeQuery } from '../services/mysql-services.js';
import { emitToConversation } from '../socket/socket-server.js';

const getMessageWithSender = async (messageId) => {
  const rows = await executeQuery(
    `SELECT m.*, u.name AS sender_name
     FROM messages m
     JOIN users u ON u.id = m.sender_id
     WHERE m.id = ? LIMIT 1`,
    [messageId],
  );
  return rows[0] || null;
};

const router = express.Router();
router.use(authenticateUser);

// GET /api/chat/conversations
router.get('/conversations', async (req, res, next) => {
  try {
    const rows = await executeQuery(
      `SELECT c.*, l.title AS listing_title, l.price AS listing_price,
              b.name AS buyer_name, s.name AS seller_name
       FROM conversations c
       JOIN listings l ON l.id = c.listing_id
       JOIN users b ON b.id = c.buyer_id
       JOIN users s ON s.id = c.seller_id
       WHERE c.buyer_id = ? OR c.seller_id = ?
       ORDER BY COALESCE(c.last_message_at, c.created_at) DESC`,
      [req.user.id, req.user.id],
    );
    res.status(200).json({ success: true, message: 'Conversations fetched.', data: rows });
  } catch (error) {
    next(error);
  }
});

// POST /api/chat/conversations -> start or reuse conversation
router.post('/conversations', async (req, res, next) => {
  try {
    const listingId = Number(req.body.listing_id);
    const listings = await executeQuery(
      'SELECT id, user_id FROM listings WHERE id = ? AND deleted_at IS NULL LIMIT 1',
      [listingId],
    );
    if (!listings.length) {
      return res.status(404).json({ success: false, message: 'Listing not found.' });
    }
    const sellerId = listings[0].user_id;
    if (sellerId === req.user.id) {
      return res.status(400).json({ success: false, message: 'Cannot chat with yourself.' });
    }

    const existing = await executeQuery(
      'SELECT * FROM conversations WHERE listing_id = ? AND buyer_id = ? LIMIT 1',
      [listingId, req.user.id],
    );
    if (existing.length) {
      return res.status(200).json({ success: true, message: 'Conversation ready.', data: existing[0] });
    }

    const insert = await executeQuery(
      'INSERT INTO conversations (listing_id, buyer_id, seller_id) VALUES (?, ?, ?)',
      [listingId, req.user.id, sellerId],
    );
    res.status(201).json({
      success: true,
      message: 'Conversation started.',
      data: { id: insert.insertId, listing_id: listingId, buyer_id: req.user.id, seller_id: sellerId },
    });
  } catch (error) {
    next(error);
  }
});

// GET /api/chat/conversations/:id/messages
router.get('/conversations/:id/messages', async (req, res, next) => {
  try {
    const convId = Number(req.params.id);
    const convs = await executeQuery(
      'SELECT * FROM conversations WHERE id = ? AND (buyer_id = ? OR seller_id = ?) LIMIT 1',
      [convId, req.user.id, req.user.id],
    );
    if (!convs.length) {
      return res.status(404).json({ success: false, message: 'Conversation not found.' });
    }

    const messages = await executeQuery(
      `SELECT m.*, u.name AS sender_name
       FROM messages m
       JOIN users u ON u.id = m.sender_id
       WHERE m.conversation_id = ?
       ORDER BY m.id ASC`,
      [convId],
    );

    const exchanges = await executeQuery(
      `SELECT e.*, eo.id AS latest_offer_id, eo.offered_listing_id, eo.cash_difference,
              eo.cash_paid_by, eo.status AS offer_status, eo.version,
              ol.title AS offered_listing_title, ol.price AS offered_listing_price,
              (SELECT li.image_url FROM listing_images li WHERE li.listing_id = ol.id ORDER BY li.is_primary DESC, li.id ASC LIMIT 1) AS offered_listing_image
       FROM exchanges e
       LEFT JOIN exchange_offers eo ON eo.exchange_id = e.id
       LEFT JOIN listings ol ON ol.id = eo.offered_listing_id
       WHERE e.conversation_id = ?
       ORDER BY eo.version DESC LIMIT 5`,
      [convId],
    );

    res.status(200).json({
      success: true,
      message: 'Messages fetched.',
      data: { conversation: convs[0], messages, exchanges },
    });
  } catch (error) {
    next(error);
  }
});

// POST /api/chat/conversations/:id/messages
router.post('/conversations/:id/messages', async (req, res, next) => {
  try {
    const convId = Number(req.params.id);
    const body = String(req.body.body || '').trim();
    if (!body) {
      return res.status(400).json({ success: false, message: 'Message body is required.' });
    }

    const convs = await executeQuery(
      'SELECT id FROM conversations WHERE id = ? AND (buyer_id = ? OR seller_id = ?) LIMIT 1',
      [convId, req.user.id, req.user.id],
    );
    if (!convs.length) {
      return res.status(404).json({ success: false, message: 'Conversation not found.' });
    }

    const result = await executeQuery(
      `INSERT INTO messages (conversation_id, sender_id, type, body) VALUES (?, ?, 'text', ?)`,
      [convId, req.user.id, body],
    );
    await executeQuery('UPDATE conversations SET last_message_at = NOW() WHERE id = ?', [convId]);

    const message = await getMessageWithSender(result.insertId);
    await emitToConversation(convId, 'message:new', message);
    await emitToConversation(convId, 'conversation:updated', { conversation_id: convId });

    res.status(201).json({
      success: true,
      message: 'Message sent.',
      data: message,
    });
  } catch (error) {
    next(error);
  }
});

// POST /api/chat/conversations/:id/offers
router.post('/conversations/:id/offers', async (req, res, next) => {
  try {
    const convId = Number(req.params.id);
    const offeredListingId = Number(req.body.offered_listing_id);
    const cashDifference = Number(req.body.cash_difference) || 0;
    const cashPaidBy = ['none', 'requester', 'owner'].includes(req.body.cash_paid_by)
      ? req.body.cash_paid_by
      : 'none';

    const convs = await executeQuery(
      'SELECT * FROM conversations WHERE id = ? AND (buyer_id = ? OR seller_id = ?) LIMIT 1',
      [convId, req.user.id, req.user.id],
    );
    if (!convs.length) {
      return res.status(404).json({ success: false, message: 'Conversation not found.' });
    }
    const conv = convs[0];

    let exchanges = await executeQuery(
      'SELECT * FROM exchanges WHERE conversation_id = ? LIMIT 1',
      [convId],
    );
    let exchangeId;
    if (exchanges.length) {
      exchangeId = exchanges[0].id;
    } else {
      const exRes = await executeQuery(
        `INSERT INTO exchanges (conversation_id, listing_id, requester_id, owner_id, status)
         VALUES (?, ?, ?, ?, 'negotiating')`,
        [convId, conv.listing_id, conv.buyer_id, conv.seller_id],
      );
      exchangeId = exRes.insertId;
    }

    const verRows = await executeQuery(
      'SELECT COALESCE(MAX(version), 0) + 1 AS next_version FROM exchange_offers WHERE exchange_id = ?',
      [exchangeId],
    );
    const nextVersion = verRows[0].next_version;

    const offerResult = await executeQuery(
      `INSERT INTO exchange_offers (exchange_id, offered_by, offered_listing_id, version, cash_difference, cash_paid_by, status)
       VALUES (?, ?, ?, ?, ?, ?, 'open')`,
      [exchangeId, req.user.id, offeredListingId, nextVersion, cashDifference, cashPaidBy],
    );
    const messageResult = await executeQuery(
      `INSERT INTO messages (conversation_id, sender_id, type, body) VALUES (?, ?, 'offer', ?)`,
      [convId, req.user.id, `Proposed exchange offer (Listing #${offeredListingId}, cash diff: ₹${cashDifference})`],
    );
    await executeQuery('UPDATE conversations SET last_message_at = NOW() WHERE id = ?', [convId]);

    const message = await getMessageWithSender(messageResult.insertId);
    await emitToConversation(convId, 'message:new', message);
    await emitToConversation(convId, 'offer:updated', {
      conversation_id: convId,
      exchange_id: exchangeId,
      offer_id: offerResult.insertId,
      status: 'open',
    });
    await emitToConversation(convId, 'conversation:updated', { conversation_id: convId });

    res.status(201).json({ success: true, message: 'Exchange offer sent.' });
  } catch (error) {
    next(error);
  }
});

// PATCH /api/chat/offers/:offerId -> accept / reject
router.patch('/offers/:offerId', async (req, res, next) => {
  try {
    const offerId = Number(req.params.offerId);
    const action = req.body.action;
    if (!['accepted', 'rejected'].includes(action)) {
      return res.status(400).json({ success: false, message: 'Invalid action.' });
    }

    const offers = await executeQuery(
      `SELECT eo.id, eo.exchange_id, e.conversation_id
       FROM exchange_offers eo
       JOIN exchanges e ON e.id = eo.exchange_id
       JOIN conversations c ON c.id = e.conversation_id
       WHERE eo.id = ? AND (c.buyer_id = ? OR c.seller_id = ?)
       LIMIT 1`,
      [offerId, req.user.id, req.user.id],
    );
    if (!offers.length) {
      return res.status(404).json({ success: false, message: 'Offer not found.' });
    }
    const offer = offers[0];

    await executeQuery('UPDATE exchange_offers SET status = ? WHERE id = ?', [action, offerId]);
    if (action === 'accepted') {
      await executeQuery(
        `UPDATE exchanges e
         JOIN exchange_offers eo ON eo.exchange_id = e.id
         SET e.status = 'confirmed'
         WHERE eo.id = ?`,
        [offerId],
      );
    } else {
      await executeQuery(
        `UPDATE exchanges e
         JOIN exchange_offers eo ON eo.exchange_id = e.id
         SET e.status = 'rejected'
         WHERE eo.id = ?`,
        [offerId],
      );
    }

    await emitToConversation(offer.conversation_id, 'offer:updated', {
      conversation_id: offer.conversation_id,
      exchange_id: offer.exchange_id,
      offer_id: offer.id,
      status: action,
    });
    await emitToConversation(offer.conversation_id, 'conversation:updated', {
      conversation_id: offer.conversation_id,
    });

    res.status(200).json({ success: true, message: `Offer ${action}.` });
  } catch (error) {
    next(error);
  }
});

// POST /api/chat/exchanges/:exchangeId/complete -> confirm exchange completed
router.post('/exchanges/:exchangeId/complete', async (req, res, next) => {
  try {
    const exchangeId = Number(req.params.exchangeId);
    const rows = await executeQuery(
      'SELECT * FROM exchanges WHERE id = ? AND (requester_id = ? OR owner_id = ?) LIMIT 1',
      [exchangeId, req.user.id, req.user.id],
    );
    if (!rows.length) {
      return res.status(404).json({ success: false, message: 'Exchange not found.' });
    }
    const exchange = rows[0];
    const offers = await executeQuery(
      `SELECT e.listing_id, eo.offered_listing_id
       FROM exchanges e LEFT JOIN exchange_offers eo ON eo.exchange_id = e.id AND eo.status = 'accepted'
       WHERE e.id = ? LIMIT 1`, [exchangeId],
    );
    if (exchange.status !== 'completed') {
      await executeQuery('UPDATE exchanges SET status = ? WHERE id = ?', ['completed', exchangeId]);
      if (offers.length) {
        for (const listingId of [offers[0].listing_id, offers[0].offered_listing_id]) {
          if (listingId) await executeQuery(
            `UPDATE product_details pd JOIN listings l ON l.id = pd.listing_id
             SET pd.quantity = GREATEST(pd.quantity - 1, 0)
             WHERE pd.listing_id = ? AND l.listing_type = 'product'`, [listingId],
          );
        }
      }
    }
    const messageResult = await executeQuery(
      `INSERT INTO messages (conversation_id, sender_id, type, body) VALUES (?, ?, 'text', ?)`,
      [exchange.conversation_id, req.user.id, 'Marked this exchange as completed.'],
    );
    await executeQuery('UPDATE conversations SET last_message_at = NOW() WHERE id = ?', [
      exchange.conversation_id,
    ]);

    const message = await getMessageWithSender(messageResult.insertId);
    await emitToConversation(exchange.conversation_id, 'message:new', message);
    await emitToConversation(exchange.conversation_id, 'exchange:updated', {
      conversation_id: exchange.conversation_id,
      exchange_id: exchangeId,
      status: 'completed',
    });
    await emitToConversation(exchange.conversation_id, 'conversation:updated', {
      conversation_id: exchange.conversation_id,
    });

    res.status(200).json({ success: true, message: 'Exchange marked as completed.' });
  } catch (error) {
    next(error);
  }
});

export default router;
