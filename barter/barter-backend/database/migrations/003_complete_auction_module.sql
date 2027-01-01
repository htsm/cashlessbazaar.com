-- Migration: Complete Auction Module (reuses auctions, bids, auction_offers, notifications, wishlists)

ALTER TABLE `auctions`
  ADD COLUMN `reserve_price` decimal(12,2) DEFAULT NULL AFTER `increment_amount`,
  ADD COLUMN `buy_now_price` decimal(12,2) DEFAULT NULL AFTER `reserve_price`,
  ADD COLUMN `auto_extend_enabled` tinyint(1) NOT NULL DEFAULT 0 AFTER `buy_now_price`,
  ADD COLUMN `auto_extend_minutes` int(10) UNSIGNED NOT NULL DEFAULT 2 AFTER `auto_extend_enabled`,
  ADD COLUMN `bid_count` int(10) UNSIGNED NOT NULL DEFAULT 0 AFTER `current_bidder_id`,
  ADD COLUMN `winner_id` bigint(20) UNSIGNED DEFAULT NULL AFTER `bid_count`,
  ADD COLUMN `final_amount` decimal(12,2) DEFAULT NULL AFTER `winner_id`,
  ADD COLUMN `ended_at` datetime DEFAULT NULL AFTER `ends_at`,
  ADD COLUMN `cancelled_reason` varchar(500) DEFAULT NULL AFTER `ended_at`,
  MODIFY COLUMN `status` enum(
    'draft',
    'scheduled',
    'live',
    'ended',
    'awaiting_payment',
    'awaiting_exchange',
    'completed',
    'unsold',
    'cancelled',
    'winner_defaulted',
    'sold',
    'failed'
  ) NOT NULL DEFAULT 'draft',
  ADD KEY `idx_auctions_status_starts` (`status`, `starts_at`),
  ADD KEY `idx_auctions_status_ends` (`status`, `ends_at`),
  ADD KEY `idx_auctions_winner` (`winner_id`),
  ADD CONSTRAINT `fk_auctions_winner` FOREIGN KEY (`winner_id`) REFERENCES `users` (`id`) ON DELETE SET NULL;

ALTER TABLE `bids`
  ADD COLUMN `is_auto_bid` tinyint(1) NOT NULL DEFAULT 0 AFTER `status`,
  ADD KEY `idx_bids_auction_created` (`auction_id`, `created_at`);

CREATE TABLE IF NOT EXISTS `auction_auto_bids` (
  `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT,
  `auction_id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `max_amount` decimal(12,2) NOT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_auto_bid_auction_user` (`auction_id`, `user_id`),
  KEY `idx_auto_bid_auction_active` (`auction_id`, `is_active`, `max_amount`),
  CONSTRAINT `fk_auto_bids_auction` FOREIGN KEY (`auction_id`) REFERENCES `auctions` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_auto_bids_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `auction_notification_logs` (
  `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT,
  `auction_id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `event_type` varchar(60) NOT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_auction_notif_event` (`auction_id`, `user_id`, `event_type`),
  CONSTRAINT `fk_anl_auction` FOREIGN KEY (`auction_id`) REFERENCES `auctions` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_anl_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
