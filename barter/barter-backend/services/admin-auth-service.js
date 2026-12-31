import crypto from 'node:crypto';
import { executeTransaction } from './mysql-services.js';

export const hashToken = (token) =>
  crypto.createHash('sha256').update(token).digest('hex');

export const loginAdminByOtp = async (mobile) =>
  executeTransaction(async (connection) => {
    const [rows] = await connection.execute(
      `SELECT id, name, email, mobile, status
       FROM admins WHERE mobile = ? LIMIT 1 FOR UPDATE`,
      [mobile],
    );
    if (!rows.length) {
      const error = new Error('No admin account is registered for this mobile number.');
      error.statusCode = 404;
      throw error;
    }
    if (rows[0].status !== 'active') {
      const error = new Error('Admin account is blocked.');
      error.statusCode = 403;
      throw error;
    }
    return rows[0];
  });
