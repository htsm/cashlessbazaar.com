
import { executeQuery } from '../services/mysql-services.js';

// Get logged-in user's profile
export const getUserProfile = async (req, res, next) => {
  try {
    const users = await executeQuery(
      `SELECT
         id,
         name,
         mobile,
         email,
         profile_image,
         address_line,
         city,
         state,
         pincode,
         country,
         mobile_verified_at,
         email_verified_at,
         created_at
       FROM users
       WHERE id = ?
         AND status = 'active'
         AND deleted_at IS NULL
       LIMIT 1`,
      [req.user.id],
    );

    if (users.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'User profile not found.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'User profile retrieved successfully.',
      data: {
        user: users[0],
      },
    });
  } catch (error) {
    next(error);
  }
};

// Update logged-in user's profile
export const updateUserProfile = async (req, res, next) => {
  try {
    const allowedFields = {
      name: 'name',
      email: 'email',
      profile_image: 'profile_image',
      address_line: 'address_line',
      city: 'city',
      state: 'state',
      pincode: 'pincode',
      country: 'country',
    };

    const updates = [];
    const values = [];

    for (const [field, column] of Object.entries(allowedFields)) {
      if (req.body[field] === undefined) {
        continue;
      }

      let value = req.body[field];

      if (value !== null && typeof value !== 'string') {
        return res.status(400).json({
          success: false,
          message: `${field} must be a string or null.`,
        });
      }

      if (typeof value === 'string') {
        value = value.trim();

        if (value === '') {
          value = null;
        }
      }

      if (field === 'name' && (!value || value.length > 150)) {
        return res.status(400).json({
          success: false,
          message: 'Name is required and must not exceed 150 characters.',
        });
      }

      if (field === 'email' && value) {
        if (
          value.length > 150 ||
          !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
        ) {
          return res.status(400).json({
            success: false,
            message: 'Please provide a valid email address.',
          });
        }

        value = value.toLowerCase();
      }

      const maxLengths = {
        profile_image: 500,
        address_line: 255,
        city: 100,
        state: 100,
        pincode: 10,
        country: 100,
      };

      if (
        maxLengths[field] &&
        value !== null &&
        value.length > maxLengths[field]
      ) {
        return res.status(400).json({
          success: false,
          message: `${field} must not exceed ${maxLengths[field]} characters.`,
        });
      }

      updates.push(`${column} = ?`);
      values.push(value);
    }

    if (updates.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Please provide at least one profile field to update.',
      });
    }

    values.push(req.user.id);

    await executeQuery(
      `UPDATE users
       SET ${updates.join(', ')}
       WHERE id = ?
         AND status = 'active'
         AND deleted_at IS NULL`,
      values,
    );

    const users = await executeQuery(
      `SELECT
         id,
         name,
         mobile,
         email,
         profile_image,
         address_line,
         city,
         state,
         pincode,
         country,
         mobile_verified_at,
         email_verified_at,
         created_at
       FROM users
       WHERE id = ?
       LIMIT 1`,
      [req.user.id],
    );

    return res.status(200).json({
      success: true,
      message: 'User profile updated successfully.',
      data: {
        user: users[0],
      },
    });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({
        success: false,
        message: 'This email address is already registered.',
      });
    }

    next(error);
  }
};

export const uploadUserPhoto = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'A profile photo is required.',
      });
    }

    const profileImage = `/uploads/profiles/${req.file.filename}`;

    await executeQuery(
      `UPDATE users
       SET profile_image = ?
       WHERE id = ? AND status = 'active' AND deleted_at IS NULL`,
      [profileImage, req.user.id],
    );

    return res.status(200).json({
      success: true,
      message: 'Profile photo uploaded successfully.',
      data: { profile_image: profileImage },
    });
  } catch (error) {
    next(error);
  }
};
