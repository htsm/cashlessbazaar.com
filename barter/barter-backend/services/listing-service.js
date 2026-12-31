import {
  executeQuery,
  executeTransaction,
} from './mysql-services.js';

const generateSlug = (title, userId) => {
  const baseSlug = title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 150);

  return `${baseSlug}-${userId}-${Date.now()}`;
};

const badRequest = (message) =>
  Object.assign(new Error(message), { statusCode: 400 });

// Services can only be bought. Products support buy_only, buy_exchange, and auction.
const sellingFields = (listingType, data) => {
  if (listingType === 'service') {
    return {
      sellingMode: 'buy_only',
      exchangeAvailable: 0,
      saleAvailable: 1,
      exchangeDescription: null,
    };
  }

  const allowedModes = ['buy_exchange', 'buy_only', 'auction'];
  const sellingMode = data.selling_mode || 'buy_exchange';

  if (!allowedModes.includes(sellingMode)) {
    throw badRequest('Invalid selling mode for product listing.');
  }

  if (sellingMode === 'auction') {
    return {
      sellingMode: 'auction',
      exchangeAvailable: 0,
      saleAvailable: 0,
      exchangeDescription: null,
    };
  }

  if (sellingMode === 'buy_only') {
    return {
      sellingMode: 'buy_only',
      exchangeAvailable: 0,
      saleAvailable: 1,
      exchangeDescription: null,
    };
  }

  return {
    sellingMode: 'buy_exchange',
    exchangeAvailable: data.exchange_available ? 1 : 0,
    saleAvailable: data.sale_available ? 1 : 0,
    exchangeDescription: data.exchange_description || null,
  };
};

const IMAGE_EDITABLE = ['draft', 'rejected', 'approved'];

// Lock the seller's listing before changing its images.
const lockForImageChange = async (connection, listingId, userId) => {
  const [rows] = await connection.execute(
    `SELECT id, status
     FROM listings
     WHERE id = ?
       AND user_id = ?
       AND deleted_at IS NULL
     FOR UPDATE`,
    [listingId, userId],
  );

  if (!rows.length) return null;

  if (!IMAGE_EDITABLE.includes(rows[0].status)) {
    throw badRequest(
      'Images can only be changed on draft, rejected or approved listings.',
    );
  }

  return rows[0];
};

// An approved listing needs approval again after its images change.
const sendBackForApproval = async (connection, listing) => {
  if (listing.status !== 'approved') return;

  await connection.execute(
    "UPDATE listings SET status = 'pending' WHERE id = ?",
    [listing.id],
  );
};

// Create a product or service listing.

// Create a product or service listing with optional uploaded images.
export const createListing = async (userId, data, files = []) => {
  return executeTransaction(async (connection) => {
    // Verify that the selected category exists and matches listing type.
    const [categories] = await connection.execute(
      `SELECT id
       FROM categories
       WHERE id = ?
         AND category_type = ?
         AND is_active = 1
         AND is_deleted = 0
         AND can_be_access = 1
       LIMIT 1`,
      [data.category_id, data.listing_type],
    );

    if (categories.length === 0) {
      const error = new Error(
        'Selected category is invalid or unavailable for this listing type.',
      );
      error.statusCode = 400;
      throw error;
    }

    // Ensure the combined image count does not exceed 10.
    const totalImages = files.length + (data.images?.length || 0);

    if (totalImages > 10) {
      const error = new Error('A listing can have a maximum of 10 images.');
      error.statusCode = 400;
      throw error;
    }

    const selling = sellingFields(data.listing_type, data);
    const slug = generateSlug(data.title, userId);

    const [listingResult] = await connection.execute(
      `INSERT INTO listings (
        user_id,
        category_id,
        listing_type,
        selling_mode,
        title,
        slug,
        description,
        price,
        currency,
        is_price_negotiable,
        exchange_available,
        sale_available,
        exchange_description,
        city,
        state,
        pincode,
        country,
        status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'draft')`,
      [
        userId,
        data.category_id,
        data.listing_type,
        selling.sellingMode,
        data.title,
        slug,
        data.description,
        data.price ?? null,
        data.currency || 'INR',
        data.is_price_negotiable ? 1 : 0,
        selling.exchangeAvailable,
        selling.saleAvailable,
        selling.exchangeDescription,
        data.city || null,
        data.state || null,
        data.pincode || null,
        data.country || 'India',
      ],
    );

    const listingId = listingResult.insertId;

    // Save product-specific information.
    if (data.listing_type === 'product') {
      const product = data.product_details;

      await connection.execute(
        `INSERT INTO product_details (
          listing_id,
          brand,
          model,
          condition_type,
          manufacture_year,
          quantity,
          specifications
        ) VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [
          listingId,
          product.brand || null,
          product.model || null,
          product.condition_type || 'used',
          product.manufacture_year ?? null,
          product.quantity || 1,
          product.specifications
            ? JSON.stringify(product.specifications)
            : null,
        ],
      );
    }

    // Save service-specific information.
    if (data.listing_type === 'service') {
      const service = data.service_details;

      await connection.execute(
        `INSERT INTO service_details (
          listing_id,
          service_mode,
          duration,
          experience_years,
          availability_description,
          service_location
        ) VALUES (?, ?, ?, ?, ?, ?)`,
        [
          listingId,
          service.service_mode || 'both',
          service.duration || null,
          service.experience_years ?? null,
          service.availability_description || null,
          service.service_location || null,
        ],
      );
    }

    // Save uploaded image files.
    const uploadedImages = files.map((file, index) => ({
      image_url: `/uploads/listings/${file.filename}`,
      alt_text: data.title,
      is_primary: index === 0,
      order_no: index,
    }));

    // Preserve compatibility with existing URL-based images.
    const imagesToSave = uploadedImages.length > 0
      ? uploadedImages
      : (data.images || []);

    for (let index = 0; index < imagesToSave.length; index += 1) {
      const image = imagesToSave[index];

      await connection.execute(
        `INSERT INTO listing_images (
          listing_id,
          image_url,
          alt_text,
          is_primary,
          order_no
        ) VALUES (?, ?, ?, ?, ?)`,
        [
          listingId,
          image.image_url,
          image.alt_text || data.title,
          image.is_primary ? 1 : index === 0 ? 1 : 0,
          image.order_no ?? index,
        ],
      );
    }

    return {
      id: listingId,
      slug,
      status: 'draft',
      image_count: imagesToSave.length,
    };
  });
};


// Retrieve listings belonging to the authenticated seller.
export const getMyListings = async (userId) => {
  return executeQuery(
    `SELECT
       l.id,
       l.category_id,
       l.listing_type,
       l.title,
       l.slug,
       l.description,
       l.price,
       l.currency,
       l.exchange_available,
       l.sale_available,
       l.selling_mode,
       l.city,
       l.status,
       l.rejection_reason,
       l.created_at,
       c.title AS category_title,
       (
         SELECT li.image_url
         FROM listing_images li
         WHERE li.listing_id = l.id
         ORDER BY li.is_primary DESC, li.order_no ASC, li.id ASC
         LIMIT 1
       ) AS primary_image
     FROM listings l
     INNER JOIN categories c ON c.id = l.category_id
     WHERE l.user_id = ?
       AND l.deleted_at IS NULL
     ORDER BY l.created_at DESC`,
    [userId],
  );
};

// Retrieve one listing, including its type-specific information and images.
export const getListingById = async (listingId, userId = null) => {
  const listings = await executeQuery(
    `SELECT
       l.*,
       c.title AS category_title,
       u.name AS seller_name
     FROM listings l
     INNER JOIN categories c ON c.id = l.category_id
     INNER JOIN users u ON u.id = l.user_id
     WHERE l.id = ?
       AND l.deleted_at IS NULL
       AND (
         l.status = 'approved'
         OR l.user_id = ?
       )
     LIMIT 1`,
    [listingId, userId],
  );

  if (listings.length === 0) {
    return null;
  }

  const listing = listings[0];

  const images = await executeQuery(
    `SELECT id, image_url, alt_text, is_primary, order_no
     FROM listing_images
     WHERE listing_id = ?
     ORDER BY is_primary DESC, order_no ASC, id ASC`,
    [listingId],
  );

  let details = null;

  if (listing.listing_type === 'product') {
    const rows = await executeQuery(
      `SELECT *
       FROM product_details
       WHERE listing_id = ?
       LIMIT 1`,
      [listingId],
    );

    details = rows[0] || null;
  }

  if (listing.listing_type === 'service') {
    const rows = await executeQuery(
      `SELECT *
       FROM service_details
       WHERE listing_id = ?
       LIMIT 1`,
      [listingId],
    );

    details = rows[0] || null;
  }

  return {
    ...listing,
    details,
    images,
  };
};

// Update an existing draft or rejected listing.
export const updateListing = async (listingId, userId, data) => {
  return executeTransaction(async (connection) => {
    const [rows] = await connection.execute(
      `SELECT id, listing_type, status
       FROM listings
       WHERE id = ?
         AND user_id = ?
         AND deleted_at IS NULL
       LIMIT 1`,
      [listingId, userId],
    );

    if (rows.length === 0) {
      const error = new Error('Listing not found.');
      error.statusCode = 404;
      throw error;
    }

    const existing = rows[0];

    if (!['draft', 'rejected', 'approved'].includes(existing.status)) {
      const error = new Error(
        'Only draft, rejected or approved listings can be edited.',
      );
      error.statusCode = 400;
      throw error;
    }

    if (data.listing_type !== existing.listing_type) {
      const error = new Error(
        'Listing type cannot be changed after creation.',
      );
      error.statusCode = 400;
      throw error;
    }

    const [categories] = await connection.execute(
      `SELECT id
       FROM categories
       WHERE id = ?
         AND category_type = ?
         AND is_active = 1
         AND is_deleted = 0
         AND can_be_access = 1
       LIMIT 1`,
      [data.category_id, existing.listing_type],
    );

    if (categories.length === 0) {
      const error = new Error('Selected category is unavailable.');
      error.statusCode = 400;
      throw error;
    }

    const selling = sellingFields(existing.listing_type, data);

    await connection.execute(
      `UPDATE listings
       SET category_id = ?,
           selling_mode = ?,
           title = ?,
           description = ?,
           price = ?,
           is_price_negotiable = ?,
           exchange_available = ?,
           sale_available = ?,
           exchange_description = ?,
           city = ?,
           state = ?,
           pincode = ?,
           country = ?,
           status = CASE WHEN ? = 'approved' THEN 'pending' ELSE 'draft' END,
           rejection_reason = NULL
       WHERE id = ? AND user_id = ?`,
      [
        data.category_id,
        selling.sellingMode,
        data.title,
        data.description,
        data.price ?? null,
        data.is_price_negotiable ? 1 : 0,
        selling.exchangeAvailable,
        selling.saleAvailable,
        selling.exchangeDescription,
        data.city || null,
        data.state || null,
        data.pincode || null,
        data.country || 'India',
        existing.status,
        listingId,
        userId,
      ],
    );

    if (existing.listing_type === 'product') {
      const product = data.product_details;

      await connection.execute(
        `UPDATE product_details
         SET brand = ?,
             model = ?,
             condition_type = ?,
             manufacture_year = ?,
             quantity = ?,
             specifications = ?
         WHERE listing_id = ?`,
        [
          product.brand || null,
          product.model || null,
          product.condition_type || 'used',
          product.manufacture_year || null,
          product.quantity || 1,
          product.specifications
            ? JSON.stringify(product.specifications)
            : null,
          listingId,
        ],
      );
    }

    if (existing.listing_type === 'service') {
      const service = data.service_details;

      await connection.execute(
        `UPDATE service_details
         SET service_mode = ?,
             duration = ?,
             experience_years = ?,
             availability_description = ?,
             service_location = ?
         WHERE listing_id = ?`,
        [
          service.service_mode || 'both',
          service.duration || null,
          service.experience_years ?? null,
          service.availability_description || null,
          service.service_location || null,
          listingId,
        ],
      );
    }

    // Replace existing images only when images are supplied.
    if (Array.isArray(data.images)) {
      await connection.execute(
        'DELETE FROM listing_images WHERE listing_id = ?',
        [listingId],
      );

      for (let index = 0; index < data.images.length; index += 1) {
        const image = data.images[index];

        await connection.execute(
          `INSERT INTO listing_images (
            listing_id, image_url, alt_text, is_primary, order_no
          ) VALUES (?, ?, ?, ?, ?)`,
          [
            listingId,
            image.image_url,
            image.alt_text || data.title,
            image.is_primary ? 1 : index === 0 ? 1 : 0,
            image.order_no ?? index,
          ],
        );
      }
    }

    return {
      id: listingId,
      status: existing.status === 'approved' ? 'pending' : 'draft',
    };
  });
};

// Soft-delete a listing owned by the seller.
export const deleteListing = async (listingId, userId) => {
  const result = await executeQuery(
    `UPDATE listings
     SET deleted_at = CURRENT_TIMESTAMP
     WHERE id = ?
       AND user_id = ?
       AND deleted_at IS NULL
`,
    [listingId, userId],
  );

  if (result.affectedRows === 0) {
    const error = new Error(
      'Listing not found or cannot be deleted in its current status.',
    );
    error.statusCode = 404;
    throw error;
  }

  return { id: listingId };
};

// Submit a draft or rejected listing for admin approval.
export const submitListing = async (listingId, userId) => {
  const result = await executeQuery(
    `UPDATE listings
     SET status = 'pending',
         rejection_reason = NULL
     WHERE id = ?
       AND user_id = ?
       AND deleted_at IS NULL
       AND status IN ('draft', 'rejected')`,
    [listingId, userId],
  );

  if (result.affectedRows === 0) {
    const error = new Error(
      'Listing not found or cannot be submitted in its current status.',
    );
    error.statusCode = 404;
    throw error;
  }

  return { id: listingId, status: 'pending' };
};


export const saveListingImages = async (listingId, userId, files) => {
  if (!files || files.length === 0) {
    throw Object.assign(new Error('Please select at least one image.'), {
      statusCode: 400,
    });
  }

  return executeTransaction(async (connection) => {
    const listing = await lockForImageChange(connection, listingId, userId);

    if (!listing) {
      throw Object.assign(new Error('Listing not found.'), {
        statusCode: 404,
      });
    }

    const [countRows] = await connection.execute(
      `SELECT COUNT(*) AS total
       FROM listing_images
       WHERE listing_id = ?`,
      [listingId],
    );

    const existingCount = Number(countRows[0].total);

    if (existingCount + files.length > 10) {
      throw Object.assign(
        new Error('A listing cannot have more than 10 images.'),
        { statusCode: 400 },
      );
    }

    const imagePaths = files.map((file, index) => ({
      image_url: `/uploads/listings/${file.filename}`,
      alt_text: null,
      is_primary: existingCount === 0 && index === 0 ? 1 : 0,
      order_no: existingCount + index,
    }));

    for (const image of imagePaths) {
      await connection.execute(
        `INSERT INTO listing_images
          (listing_id, image_url, alt_text, is_primary, order_no)
         VALUES (?, ?, ?, ?, ?)`,
        [
          listingId,
          image.image_url,
          image.alt_text,
          image.is_primary,
          image.order_no,
        ],
      );
    }

    await sendBackForApproval(connection, listing);

    return imagePaths;
  });
};

export const removeListingImage = async (listingId, imageId, userId) =>
  executeTransaction(async (connection) => {
    const listing = await lockForImageChange(connection, listingId, userId);
    if (!listing) return null;

    const [deleted] = await connection.execute(
      'DELETE FROM listing_images WHERE id = ? AND listing_id = ?',
      [imageId, listingId],
    );
    if (!deleted.affectedRows) return false;

    await sendBackForApproval(connection, listing);
    return true;
  });

export const setPrimaryListingImage = async (listingId, imageId, userId) =>
  executeTransaction(async (connection) => {
    const listing = await lockForImageChange(connection, listingId, userId);
    if (!listing) return null;

    const [images] = await connection.execute(
      'SELECT id FROM listing_images WHERE id = ? AND listing_id = ? LIMIT 1',
      [imageId, listingId],
    );
    if (!images.length) return null;

    await connection.execute(
      'UPDATE listing_images SET is_primary = 0 WHERE listing_id = ?',
      [listingId],
    );
    await connection.execute(
      'UPDATE listing_images SET is_primary = 1 WHERE id = ? AND listing_id = ?',
      [imageId, listingId],
    );

    await sendBackForApproval(connection, listing);
    return true;
  });