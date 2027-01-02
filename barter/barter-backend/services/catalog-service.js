import { executeQuery } from './mysql-services.js';

export const searchCatalog = async (filters) => {
  const clauses = [
    `l.status = 'approved'`,
    `l.deleted_at IS NULL`,
    `(l.listing_type <> 'product' OR COALESCE(pd.quantity, 0) > 0)`,
    `(l.selling_mode <> 'auction' OR EXISTS (SELECT 1 FROM auctions ax WHERE ax.listing_id = l.id AND ax.status IN ('scheduled', 'live') AND ax.ends_at > NOW()))`,
  ];
  const values = [];

  if (filters.type) {
    clauses.push('l.listing_type = ?');
    values.push(filters.type);
  }
  if (filters.category_id) {
    clauses.push('l.category_id = ?');
    values.push(Number(filters.category_id));
  }
  if (filters.city) {
    clauses.push('l.city = ?');
    values.push(filters.city);
  }
  if (filters.search) {
    clauses.push('(l.title LIKE ? OR l.description LIKE ?)');
    values.push(`%${filters.search}%`, `%${filters.search}%`);
  }

  const offset = (filters.page - 1) * filters.limit;
  const [rows, countRows] = await Promise.all([
    executeQuery(
      `SELECT l.id, l.title, l.slug, l.description, l.price, l.listing_type,
              l.selling_mode, l.city, l.status, l.created_at,
              c.title AS category_title,
              u.name AS seller_name,
              (SELECT li.image_url FROM listing_images li
               WHERE li.listing_id = l.id
               ORDER BY li.is_primary DESC, li.order_no ASC, li.id ASC LIMIT 1) AS primary_image
       FROM listings l
       LEFT JOIN product_details pd ON pd.listing_id = l.id
       JOIN categories c ON c.id = l.category_id
       JOIN users u ON u.id = l.user_id
       WHERE ${clauses.join(' AND ')}
       ORDER BY l.created_at DESC
       LIMIT ? OFFSET ?`,
      [...values, filters.limit, offset],
    ),
    executeQuery(
      `SELECT COUNT(*) AS total FROM listings l
       LEFT JOIN product_details pd ON pd.listing_id = l.id
       WHERE ${clauses.join(' AND ')}`,
      values,
    ),
  ]);

  return {
    items: rows,
    pagination: {
      page: filters.page,
      limit: filters.limit,
      total: Number(countRows[0]?.total || 0),
    },
  };
};

export const getPublicListing = async (id) => {
  const rows = await executeQuery(
    `SELECT l.*, c.title AS category_title, u.name AS seller_name
     FROM listings l
     LEFT JOIN product_details pd ON pd.listing_id = l.id
     JOIN categories c ON c.id = l.category_id
     JOIN users u ON u.id = l.user_id
     WHERE l.id = ? AND l.status = 'approved' AND l.deleted_at IS NULL
       AND (l.listing_type <> 'product' OR COALESCE(pd.quantity, 0) > 0)
       AND (l.selling_mode <> 'auction' OR EXISTS (SELECT 1 FROM auctions ax WHERE ax.listing_id = l.id AND ax.status IN ('scheduled', 'live') AND ax.ends_at > NOW()))
     LIMIT 1`,
    [id],
  );
  if (!rows.length) return null;
  const listing = rows[0];
  const [images, details] = await Promise.all([
    executeQuery(
      `SELECT id, image_url, alt_text, is_primary, order_no
       FROM listing_images WHERE listing_id = ? ORDER BY is_primary DESC, order_no ASC`,
      [id],
    ),
    listing.listing_type === 'product'
      ? executeQuery('SELECT * FROM product_details WHERE listing_id = ? LIMIT 1', [id])
      : executeQuery('SELECT * FROM service_details WHERE listing_id = ? LIMIT 1', [id]),
  ]);
  return { ...listing, details: details[0] || null, images };
};
