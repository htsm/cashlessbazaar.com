ALTER TABLE admins
  ADD COLUMN IF NOT EXISTS mobile VARCHAR(20) NULL AFTER email,
  ADD COLUMN IF NOT EXISTS mobile_verified_at DATETIME NULL AFTER mobile;

CREATE UNIQUE INDEX IF NOT EXISTS uq_admins_mobile ON admins (mobile);

CREATE UNIQUE INDEX IF NOT EXISTS uq_product_details_listing ON product_details (listing_id);
CREATE UNIQUE INDEX IF NOT EXISTS uq_service_details_listing ON service_details (listing_id);
CREATE UNIQUE INDEX IF NOT EXISTS uq_vendor_profiles_user ON vendor_profiles (user_id);
