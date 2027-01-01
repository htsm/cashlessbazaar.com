import { executeQuery, executeTransaction } from './mysql-services.js';

export function maskBidderName(name, userId) {
  if (!name || String(name).trim().length < 2) return `Bidder #${userId}`;
  const trimmed = String(name).trim();
  return `${trimmed[0]}***${trimmed[trimmed.length - 1]}`;
}

export async function recordAuctionNotification(conn, { auctionId, userId, eventType, title, data = {} }) {
  if (!userId) return;
  try {
    const [logRes] = await conn.execute(
      `INSERT IGNORE INTO auction_notification_logs (auction_id, user_id, event_type) VALUES (?, ?, ?)`,
      [auctionId, userId, eventType],
    );
    if (logRes.affectedRows > 0) {
      await conn.execute(
        `INSERT INTO notifications (user_id, type, title, data) VALUES (?, ?, ?, ?)`,
        [userId, eventType, title, JSON.stringify({ auction_id: auctionId, ...data })],
      );
    }
  } catch (err) {
    // Do not break primary auction transaction on notification failure
    console.error('Auction notification error:', err.message);
  }
}

export async function activateScheduledAuctions() {
  const result = await executeQuery(
    `UPDATE auctions
     SET status = 'live'
     WHERE status = 'scheduled' AND starts_at <= NOW() AND ends_at > NOW()`,
  );
  return result.affectedRows || 0;
}

export async function endExpiredAuctions() {
  const expired = await executeQuery(
    `SELECT id FROM auctions WHERE status = 'live' AND ends_at <= NOW() LIMIT 50`,
  );
  let processed = 0;

  for (const row of expired) {
    try {
      await executeTransaction(async (conn) => {
        const [rows] = await conn.execute(
          `SELECT a.*, l.user_id AS seller_id, l.title AS listing_title
           FROM auctions a
           JOIN listings l ON l.id = a.listing_id
           WHERE a.id = ? FOR UPDATE`,
          [row.id],
        );
        if (!rows.length) return;
        const auction = rows[0];
        if (auction.status !== 'live') return;

        const [topBids] = await conn.execute(
          `SELECT id, user_id, amount FROM bids
           WHERE auction_id = ?
           ORDER BY amount DESC, id ASC LIMIT 1`,
          [auction.id],
        );

        const hasBid = topBids.length > 0;
        const topBid = hasBid ? topBids[0] : null;
        const reserveMet =
          hasBid &&
          (auction.reserve_price === null ||
            auction.reserve_price === undefined ||
            Number(topBid.amount) >= Number(auction.reserve_price));

        if (!hasBid || !reserveMet) {
          await conn.execute(
            `UPDATE auctions SET status = 'unsold', ended_at = NOW() WHERE id = ?`,
            [auction.id],
          );
          await recordAuctionNotification(conn, {
            auctionId: auction.id,
            userId: auction.seller_id,
            eventType: 'auction_unsold',
            title: `Auction ended unsold: ${auction.listing_title}`,
            data: { reason: hasBid ? 'reserve_not_met' : 'no_bids' },
          });
          return;
        }

        await conn.execute(`UPDATE bids SET status = 'unpaid' WHERE auction_id = ? AND id != ?`, [
          auction.id,
          topBid.id,
        ]);
        await conn.execute(`UPDATE bids SET status = 'won' WHERE id = ?`, [topBid.id]);
        await conn.execute(
          `UPDATE auctions
           SET status = 'awaiting_payment',
               winner_id = ?,
               final_amount = ?,
               current_amount = ?,
               current_bidder_id = ?,
               ended_at = NOW()
           WHERE id = ?`,
          [topBid.user_id, topBid.amount, topBid.amount, topBid.user_id, auction.id],
        );

        await recordAuctionNotification(conn, {
          auctionId: auction.id,
          userId: auction.seller_id,
          eventType: 'auction_ended_seller',
          title: `Auction ended with a winner: ${auction.listing_title}`,
          data: { winner_id: topBid.user_id, final_amount: topBid.amount },
        });
        await recordAuctionNotification(conn, {
          auctionId: auction.id,
          userId: topBid.user_id,
          eventType: 'auction_won',
          title: `You won the auction: ${auction.listing_title}!`,
          data: { final_amount: topBid.amount },
        });
        processed += 1;
      });
    } catch (err) {
      console.error(`Failed to end auction #${row.id}:`, err.message);
    }
  }
  return processed;
}
