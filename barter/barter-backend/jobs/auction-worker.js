import { activateScheduledAuctions, endExpiredAuctions } from '../services/auction-service.js';

let timer = null;
let running = false;

async function runAuctionTick() {
  if (running) return;
  running = true;
  try {
    await activateScheduledAuctions();
    await endExpiredAuctions();
  } catch (err) {
    console.error('Auction worker tick error:', err.message);
  } finally {
    running = false;
  }
}

export function startAuctionWorker(intervalMs = 15000) {
  if (timer) return;
  // Immediate run on startup for restart recovery
  runAuctionTick();
  timer = setInterval(runAuctionTick, intervalMs);
  if (typeof timer.unref === 'function') timer.unref();
}
