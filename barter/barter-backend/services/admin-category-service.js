import { executeQuery } from './mysql-services.js';

export const insertCategory = async (data) => {
  const [existing] = await executeQuery(
    'SELECT id FROM categories WHERE slug = ? LIMIT 1',
    [data.slug],
  );
  const slug = existing ? `${data.slug}-${Date.now()}` : data.slug;
  const result = await executeQuery(
    `INSERT INTO categories
      (parent_id, category_type, title, subtitle, description, order_no, slug, is_active, can_be_access, is_deleted)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1, 0)`,
    [data.parent_id, data.category_type, data.title, data.subtitle, data.description, data.order_no, slug, data.is_active],
  );
  return { id: result.insertId, ...data, slug };
};

export const modifyCategory = async (id, body) => {
  const allowed = {
    parent_id: 'parent_id',
    category_type: 'category_type',
    title: 'title',
    subtitle: 'subtitle',
    description: 'description',
    order_no: 'order_no',
    is_active: 'is_active',
  };
  const updates = [];
  const values = [];
  for (const [field, column] of Object.entries(allowed)) {
    if (body[field] !== undefined) {
      updates.push(`${column} = ?`);
      values.push(body[field]);
    }
  }
  if (!updates.length) return null;
  values.push(id);
  const result = await executeQuery(
    `UPDATE categories SET ${updates.join(', ')} WHERE id = ? AND is_deleted = 0`,
    values,
  );
  if (result.affectedRows === 0) return null;
  const [rows] = await executeQuery('SELECT * FROM categories WHERE id = ? LIMIT 1', [id]);
  return rows[0] || null;
};

export const removeCategory = async (id) => {
  const result = await executeQuery(
    'UPDATE categories SET is_deleted = 1, is_active = 0 WHERE id = ? AND is_deleted = 0',
    [id],
  );
  return result.affectedRows > 0;
};
