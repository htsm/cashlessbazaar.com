import { verifyAdminAccessToken } from '../services/jwt.js';
import { executeQuery } from '../services/mysql-services.js';

export const authenticateAdmin = async (req, res, next) => {
  try {
    const header = req.headers.authorization;
    if (!header?.startsWith('Bearer ')) {
      return res.status(401).json({ success: false, message: 'Admin authentication required.' });
    }

    let payload;
    try {
      payload = verifyAdminAccessToken(header.split(' ')[1]);
    } catch {
      return res.status(401).json({ success: false, message: 'Invalid or expired admin access token.' });
    }

    const rows = await executeQuery(
      `SELECT id, name, email, status FROM admins
       WHERE id = ? AND status = 'active' LIMIT 1`,
      [payload.sub],
    );
    if (!rows.length) {
      return res.status(401).json({ success: false, message: 'Admin account not found.' });
    }

    req.admin = rows[0];
    next();
  } catch (error) {
    next(error);
  }
};
