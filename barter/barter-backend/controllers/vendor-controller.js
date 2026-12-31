
import { executeQuery } from '../services/mysql-services.js';

const vendorFields = {
  business_name: 150,
  description: 5000,
  business_logo: 500,
  business_banner: 500,
  contact_email: 150,
  contact_mobile: 20,
  address_line: 255,
  city: 100,
  state: 100,
  pincode: 10,
  country: 100,
};

const allowedBusinessTypes = ['individual', 'business', 'organization'];

const validateVendorData = (body, isUpdate = false) => {
  const updates = {};
  
  for (const [field, maxLength] of Object.entries(vendorFields)) {
    if (body[field] === undefined) continue;

    let value = body[field];

    if (value !== null && typeof value !== 'string') {
      return { error: `${field} must be a string or null.` };
    }

    if (typeof value === 'string') {
      value = value.trim();
      if (value === '') value = null;
    }

    if (field === 'business_name' && (!value || value.length > 150)) {
      return {
        error: 'Business name is required and must not exceed 150 characters.',
      };
    }

    if (field === 'contact_email' && value) {
      if (
        value.length > 150 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
      ) {
        return { error: 'Please provide a valid contact email.' };
      }

      value = value.toLowerCase();
    }

    if (value !== null && value.length > maxLength) {
      return {
        error: `${field} must not exceed ${maxLength} characters.`,
      };
    }

    updates[field] = value;
  }

  if (body.business_type !== undefined) {
    if (!allowedBusinessTypes.includes(body.business_type)) {
      return {
        error: 'Business type must be individual, business, or organization.',
      };
    }

    updates.business_type = body.business_type;
  }

  if (!isUpdate && !updates.business_name) {
    return { error: 'Business name is required.' };
  }

  if (isUpdate && Object.keys(updates).length === 0) {
    return { error: 'Please provide at least one field to update.' };
  }

  return { updates };
};

// Create vendor profile
export const createVendorProfile = async (req, res, next) => {
  try {
    const { updates, error } = validateVendorData(req.body);

    if (error) {
      return res.status(400).json({
        success: false,
        message: error,
      });
    }

    const fields = Object.keys(updates);
    const columns = fields.join(', ');
    const placeholders = fields.map(() => '?').join(', ');
    const values = fields.map((field) => updates[field]);

    await executeQuery(
      `INSERT INTO vendor_profiles
       (user_id, ${columns})
       VALUES (?, ${placeholders})`,
      [req.user.id, ...values],
    );

    const vendors = await executeQuery(
      `SELECT *
       FROM vendor_profiles
       WHERE user_id = ?
       LIMIT 1`,
      [req.user.id],
    );

    return res.status(201).json({
      success: true,
      message: 'Vendor profile created successfully.',
      data: {
        vendor: vendors[0],
      },
    });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({
        success: false,
        message: 'A vendor profile already exists for this account.',
      });
    }

    next(error);
  }
};

// Get logged-in user's vendor profile
export const getVendorProfile = async (req, res, next) => {
  try {
    const vendors = await executeQuery(
      `SELECT *
       FROM vendor_profiles
       WHERE user_id = ?
       LIMIT 1`,
      [req.user.id],
    );

    if (vendors.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Vendor profile not found.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Vendor profile retrieved successfully.',
      data: {
        vendor: vendors[0],
      },
    });
  } catch (error) {
    next(error);
  }
};

// Update logged-in user's vendor profile
export const updateVendorProfile = async (req, res, next) => {
  try {
    const { updates, error } = validateVendorData(req.body, true);

    if (error) {
      return res.status(400).json({
        success: false,
        message: error,
      });
    }

    const fields = Object.keys(updates);
    const setClause = fields.map((field) => `${field} = ?`).join(', ');
    const values = fields.map((field) => updates[field]);

    const result = await executeQuery(
      `UPDATE vendor_profiles
       SET ${setClause}
       WHERE user_id = ?`,
      [...values, req.user.id],
    );

    const vendors = await executeQuery(
      `SELECT *
       FROM vendor_profiles
       WHERE user_id = ?
       LIMIT 1`,
      [req.user.id],
    );

    if (vendors.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Vendor profile not found. Create one first.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Vendor profile updated successfully.',
      data: {
        vendor: vendors[0],
      },
    });
  } catch (error) {
    next(error);
  }
};
