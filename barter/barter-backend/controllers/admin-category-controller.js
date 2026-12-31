import {
  insertCategory,
  modifyCategory,
  removeCategory,
} from '../services/admin-category-service.js';
import { executeQuery } from '../services/mysql-services.js';
import { addAuditLog } from '../services/audit-service.js';

const slugify = (value) =>
  value.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const validId = (value) => {
  const id = Number(value);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
};

export const createCategory = async (req, res, next) => {
  try {
    const { parent_id, category_type, title, subtitle, description, order_no, is_active } = req.body;
    if (!['product', 'service'].includes(category_type) || typeof title !== 'string' || !title.trim()) {
      return res.status(400).json({ success: false, message: 'category_type and title are required.' });
    }
    const category = await insertCategory({
      parent_id: parent_id ?? null,
      category_type,
      title: title.trim(),
      subtitle: subtitle ?? null,
      description: description ?? null,
      order_no: Number.isInteger(order_no) ? order_no : 0,
      slug: slugify(title),
      is_active: is_active === false ? 0 : 1,
    });
    await addAuditLog(req.admin.id, 'category.create', 'category', category.id, { title });
    res.status(201).json({ success: true, message: 'Category created successfully.', data: category });
  } catch (error) {
    next(error);
  }
};

export const updateCategory = async (req, res, next) => {
  try {
    const id = validId(req.params.id);
    if (!id) return res.status(400).json({ success: false, message: 'Invalid category ID.' });
    const category = await modifyCategory(id, req.body);
    if (!category) return res.status(404).json({ success: false, message: 'Category not found.' });
    await addAuditLog(req.admin.id, 'category.update', 'category', id, req.body);
    res.status(200).json({ success: true, message: 'Category updated successfully.', data: category });
  } catch (error) {
    next(error);
  }
};

export const deleteCategory = async (req, res, next) => {
  try {
    const id = validId(req.params.id);
    if (!id) return res.status(400).json({ success: false, message: 'Invalid category ID.' });
    const deleted = await removeCategory(id);
    if (!deleted) return res.status(404).json({ success: false, message: 'Category not found.' });
    await addAuditLog(req.admin.id, 'category.delete', 'category', id, {});
    res.status(200).json({ success: true, message: 'Category deleted successfully.' });
  } catch (error) {
    next(error);
  }
};
