import express from 'express';
import { authenticateAdmin } from '../middleware/admin-auth-middleware.js';
import { requirePermission } from '../middleware/admin-permission-middleware.js';
import { executeQuery } from '../services/mysql-services.js';
import { addAuditLog } from '../services/audit-service.js';

const router = express.Router();
router.use(authenticateAdmin);

router.get('/pending', requirePermission('listings.approve'), async (req, res, next) => {
  try {
    const rows = await executeQuery(
      `SELECT id, title, listing_type, selling_mode, user_id, status, created_at
       FROM listings WHERE status = 'pending' AND deleted_at IS NULL ORDER BY created_at ASC`,
    );
    res.status(200).json({ success: true, message: 'Pending listings fetched successfully.', data: rows });
  } catch (error) { next(error); }
});

router.post('/:id/approve', requirePermission('listings.approve'), async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const result = await executeQuery(
      `UPDATE listings SET status = 'approved', rejection_reason = NULL, approved_by = ?, approved_at = NOW(), published_at = NOW()
       WHERE id = ? AND status = 'pending' AND deleted_at IS NULL`,
      [req.admin.id, id],
    );
    if (!result.affectedRows) return res.status(404).json({ success: false, message: 'Pending listing not found.' });
    await addAuditLog(req.admin.id, 'listing.approve', 'listing', id, {});
    res.status(200).json({ success: true, message: 'Listing approved successfully.' });
  } catch (error) { next(error); }
});

router.post('/:id/reject', requirePermission('listings.approve'), async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const reason = String(req.body.reason || '').trim();
    if (!reason) return res.status(400).json({ success: false, message: 'A rejection reason is required.' });
    const result = await executeQuery(
      `UPDATE listings SET status = 'rejected', rejection_reason = ?, approved_by = NULL, approved_at = NULL
       WHERE id = ? AND status = 'pending' AND deleted_at IS NULL`,
      [reason, id],
    );
    if (!result.affectedRows) return res.status(404).json({ success: false, message: 'Pending listing not found.' });
    await addAuditLog(req.admin.id, 'listing.reject', 'listing', id, { reason });
    res.status(200).json({ success: true, message: 'Listing rejected successfully.' });
  } catch (error) { next(error); }
});

export default router;
