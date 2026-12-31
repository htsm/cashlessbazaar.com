import { executeQuery } from '../services/mysql-services.js';

export const requirePermission = (permissionKey) => async (req, res, next) => {
  try {
    const rows = await executeQuery(
      `SELECT 1
       FROM admin_roles ar
       JOIN role_permissions rp ON rp.role_id = ar.role_id
       JOIN permissions p ON p.id = rp.permission_id
       WHERE ar.admin_id = ? AND p.perm_key = ?
       LIMIT 1`,
      [req.admin.id, permissionKey],
    );
    if (!rows.length) {
      return res.status(403).json({ success: false, message: 'Permission denied.' });
    }
    next();
  } catch (error) {
    next(error);
  }
};
