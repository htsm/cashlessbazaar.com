import express from 'express';
import { executeQuery } from '../services/mysql-services.js';
import { authenticateAdmin } from '../middleware/admin-auth-middleware.js';

const router = express.Router();

// POST /api/contact -> public contact form submission
router.post('/contact', async (req, res, next) => {
  try {
    const name = String(req.body.name || '').trim();
    const email = String(req.body.email || '').trim();
    const phone = req.body.phone ? String(req.body.phone).trim() : null;
    const topic = req.body.topic ? String(req.body.topic).trim() : 'General Inquiry';
    const subject = req.body.subject ? String(req.body.subject).trim() : null;
    const message = String(req.body.message || '').trim();

    if (!name || name.length < 2) {
      return res.status(400).json({ success: false, message: 'Name is required (at least 2 characters).' });
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ success: false, message: 'A valid email address is required.' });
    }
    if (!message || message.length < 10) {
      return res.status(400).json({ success: false, message: 'Message must be at least 10 characters.' });
    }

    const result = await executeQuery(
      `INSERT INTO contact_messages (name, email, phone, topic, subject, message, status)
       VALUES (?, ?, ?, ?, ?, ?, 'open')`,
      [name, email, phone, topic, subject, message],
    );

    res.status(201).json({
      success: true,
      message: 'Your message has been submitted. Our team will get back to you soon.',
      data: { id: result.insertId },
    });
  } catch (error) {
    next(error);
  }
});

// GET /api/admin/contact-messages -> list all contact queries for admin
router.get('/admin/contact-messages', authenticateAdmin, async (_req, res, next) => {
  try {
    const rows = await executeQuery(
      'SELECT * FROM contact_messages ORDER BY id DESC',
    );
    res.status(200).json({
      success: true,
      message: 'Contact messages fetched.',
      data: rows,
    });
  } catch (error) {
    next(error);
  }
});

// PATCH /api/admin/contact-messages/:id -> update status / admin note
router.patch('/admin/contact-messages/:id', authenticateAdmin, async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const status = req.body.status;
    const allowed = ['open', 'in_progress', 'resolved'];
    if (!allowed.includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status.' });
    }
    const adminNote = req.body.admin_note !== undefined ? String(req.body.admin_note).trim() : null;

    await executeQuery(
      'UPDATE contact_messages SET status = ?, admin_note = COALESCE(?, admin_note) WHERE id = ?',
      [status, adminNote, id],
    );

    res.status(200).json({ success: true, message: 'Contact query updated.' });
  } catch (error) {
    next(error);
  }
});

// DELETE /api/admin/contact-messages/:id -> delete a contact query
router.delete('/admin/contact-messages/:id', authenticateAdmin, async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    await executeQuery('DELETE FROM contact_messages WHERE id = ?', [id]);
    res.status(200).json({ success: true, message: 'Contact query deleted.' });
  } catch (error) {
    next(error);
  }
});

export default router;
