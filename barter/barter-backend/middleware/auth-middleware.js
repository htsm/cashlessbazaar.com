
import { verifyUserAccessToken } from '../services/jwt.js';
import { executeQuery } from '../services/mysql-services.js';

export const authenticateUser = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required. Please log in.',
      });
    }

    const token = authHeader.split(' ')[1];

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Access token is missing.',
      });
    }

    let payload;

    try {
      payload = verifyUserAccessToken(token);
    } catch {
      return res.status(401).json({
        success: false,
        message: 'Invalid or expired access token.',
      });
    }

    const users = await executeQuery(
      `SELECT id, name, mobile, status
       FROM users
       WHERE id = ? AND deleted_at IS NULL
       LIMIT 1`,
      [payload.sub],
    );

    if (users.length === 0) {
      return res.status(401).json({
        success: false,
        message: 'User account not found.',
      });
    }

    const user = users[0];

    if (user.status !== 'active') {
      return res.status(403).json({
        success: false,
        message: 'Your account is not active.',
      });
    }

    req.user = {
      id: user.id,
      name: user.name,
      mobile: user.mobile,
    };

    next();
  } catch (error) {
    next(error);
  }
};
