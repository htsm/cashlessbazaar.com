import { executeQuery } from './mysql-services.js';

export const addAuditLog = (adminId, action, targetType, targetId, details = {}) =>
  executeQuery(
    `INSERT INTO audit_logs
      (admin_id, action, target_type, target_id, details)
     VALUES (?, ?, ?, ?, ?)`,
    [adminId, action, targetType, targetId, JSON.stringify(details)],
  );