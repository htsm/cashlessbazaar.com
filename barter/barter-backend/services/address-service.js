import { executeQuery, executeTransaction } from './mysql-services.js';

export const getAddresses = (userId) =>
  executeQuery(
    `SELECT id, full_name, phone, line1, city, state, postal_code, is_default, created_at, updated_at
     FROM addresses WHERE user_id = ? ORDER BY is_default DESC, id DESC`,
    [userId],
  );

export const addAddress = (userId, data) =>
  executeTransaction(async (connection) => {
    if (data.is_default) {
      await connection.execute('UPDATE addresses SET is_default = 0 WHERE user_id = ?', [userId]);
    }
    const [result] = await connection.execute(
      `INSERT INTO addresses (user_id, full_name, phone, line1, city, state, postal_code, is_default)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [userId, data.full_name, data.phone, data.line1, data.city, data.state, data.postal_code, data.is_default ? 1 : 0],
    );
    const [rows] = await connection.execute('SELECT * FROM addresses WHERE id = ? AND user_id = ?', [result.insertId, userId]);
    return rows[0];
  });

export const editAddress = (addressId, userId, data) =>
  executeTransaction(async (connection) => {
    if (data.is_default) {
      await connection.execute('UPDATE addresses SET is_default = 0 WHERE user_id = ?', [userId]);
    }
    const fields = Object.keys(data).map((key) => `${key} = ?`);
    if (!fields.length) return null;
    const values = Object.values(data).map((value) => typeof value === 'boolean' ? (value ? 1 : 0) : value);
    values.push(addressId, userId);
    const [result] = await connection.execute(
      `UPDATE addresses SET ${fields.join(', ')} WHERE id = ? AND user_id = ?`,
      values,
    );
    if (result.affectedRows === 0) return null;
    const [rows] = await connection.execute('SELECT * FROM addresses WHERE id = ? AND user_id = ?', [addressId, userId]);
    return rows[0];
  });

export const removeAddress = async (addressId, userId) => {
  const result = await executeQuery('DELETE FROM addresses WHERE id = ? AND user_id = ?', [addressId, userId]);
  return result.affectedRows > 0;
};
