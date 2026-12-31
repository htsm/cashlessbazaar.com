
import {
  generateAndSaveOtp,
  verifyOtp,
} from '../services/otp-service.js';

import {
  generateUserAccessToken,
  generateRefreshToken,
  hashRefreshToken,
} from '../services/jwt.js';

import { executeQuery, executeTransaction } from '../services/mysql-services.js';

import { env } from '../config/env.js';

// Send OTP
export const sendOtp = async (req, res, next) => {
  try {
    const { mobile } = req.body;

    if (!mobile || !/^[0-9]{10,15}$/.test(String(mobile))) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid mobile number.',
      });
    }

    const result = await generateAndSaveOtp(String(mobile), 'login');

    return res.status(200).json({
      success: true,
      message: 'OTP generated successfully.',
      data: {
        mobile: String(mobile),
        expiresIn: result.expiresIn,
        ...(env.nodeEnv === 'development' && {
          developmentOtp: result.developmentOtp,
        }),
      },
    });
  } catch (error) {
    next(error);
  }
};

// Verify OTP and login/register user
export const verifyOtpAndLogin = async (req, res, next) => {
  try {
    const { mobile, otp } = req.body;

    if (
      !mobile ||
      !/^[0-9]{10,15}$/.test(String(mobile)) ||
      !otp ||
      !/^[0-9]{6}$/.test(String(otp))
    ) {
      return res.status(400).json({
        success: false,
        message: 'Valid mobile number and 6-digit OTP are required.',
      });
    }

    // Verify OTP
    await verifyOtp(String(mobile), String(otp), 'login');

    // Create/find user and save session
    const refreshToken = generateRefreshToken();
    const refreshTokenHash = hashRefreshToken(refreshToken);

    const user = await executeTransaction(async (connection) => {
      const [users] = await connection.execute(
        `SELECT id, name, mobile, status
         FROM users
         WHERE mobile = ?
         LIMIT 1
         FOR UPDATE`,
        [String(mobile)],
      );

      let currentUser;

      if (users.length === 0) {
        const [insertResult] = await connection.execute(
          `INSERT INTO users
            (mobile, status, mobile_verified_at, last_login_at)
           VALUES (?, 'active', NOW(), NOW())`,
          [String(mobile)],
        );

        currentUser = {
          id: insertResult.insertId,
          name: null,
          mobile: String(mobile),
          status: 'active',
        };
      } else {
        currentUser = users[0];

        if (currentUser.status !== 'active') {
          const error = new Error(
            'Your account is not active. Please contact support.',
          );
          error.statusCode = 403;
          throw error;
        }

        await connection.execute(
          `UPDATE users
           SET mobile_verified_at = COALESCE(mobile_verified_at, NOW()),
               last_login_at = NOW()
           WHERE id = ?`,
          [currentUser.id],
        );
      }

      // Save refresh-token session
      await connection.execute(
        `INSERT INTO user_sessions
          (user_id, refresh_token_hash, expires_at)
         VALUES (?, ?, DATE_ADD(NOW(), INTERVAL 30 DAY))`,
        [currentUser.id, refreshTokenHash],
      );

      return currentUser;
    });

    const accessToken = generateUserAccessToken(user);

    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure: env.nodeEnv === 'production',
      sameSite: 'lax',
      path: '/api/auth',
      maxAge: 30 * 24 * 60 * 60 * 1000,
    });

    return res.status(200).json({
      success: true,
      message: 'Login successful.',
      data: {
        accessToken,
        user: {
          id: user.id,
          name: user.name,
          mobile: user.mobile,
        },
      },
    });
  } catch (error) {
    if (error.statusCode) {
      return res.status(error.statusCode).json({
        success: false,
        message: error.message,
      });
    }

    if (error.code && [
      'NOT_FOUND',
      'ALREADY_USED',
      'EXPIRED',
      'ATTEMPTS_EXCEEDED',
      'INVALID',
    ].includes(error.code)) {
      return res.status(400).json({
        success: false,
        message: error.message,
        remainingAttempts: error.remainingAttempts,
      });
    }

    next(error);
  }
};


export const refreshAccessToken = async (req, res, next) => {
  try {
    const oldRefreshToken = req.cookies?.refreshToken;

    if (!oldRefreshToken) {
      return res.status(401).json({
        success: false,
        message: 'Refresh token is missing. Please log in again.',
      });
    }

    const oldTokenHash = hashRefreshToken(oldRefreshToken);

    // Generate the replacement token
    const newRefreshToken = generateRefreshToken();
    const newTokenHash = hashRefreshToken(newRefreshToken);

    const user = await executeTransaction(async (connection) => {
      const [sessions] = await connection.execute(
        `SELECT
           s.id AS session_id,
           u.id,
           u.name,
           u.mobile,
           u.status
         FROM user_sessions s
         INNER JOIN users u ON u.id = s.user_id
         WHERE s.refresh_token_hash = ?
           AND s.revoked_at IS NULL
           AND s.expires_at > NOW()
           AND u.deleted_at IS NULL
         LIMIT 1
         FOR UPDATE`,
        [oldTokenHash],
      );

      if (sessions.length === 0) {
        const error = new Error('Invalid or expired refresh token.');
        error.statusCode = 401;
        throw error;
      }

      const currentUser = sessions[0];

      if (currentUser.status !== 'active') {
        const error = new Error('Your account is not active.');
        error.statusCode = 403;
        throw error;
      }

      // Revoke the old refresh-token session
      await connection.execute(
        `UPDATE user_sessions
         SET revoked_at = NOW()
         WHERE id = ? AND revoked_at IS NULL`,
        [currentUser.session_id],
      );

      // Create a replacement session
      await connection.execute(
        `INSERT INTO user_sessions
          (user_id, refresh_token_hash, expires_at)
         VALUES (?, ?, DATE_ADD(NOW(), INTERVAL 30 DAY))`,
        [currentUser.id, newTokenHash],
      );

      return currentUser;
    });

    const accessToken = generateUserAccessToken(user);

    res.cookie('refreshToken', newRefreshToken, {
      httpOnly: true,
      secure: env.nodeEnv === 'production',
      sameSite: 'lax',
      path: '/api/auth',
      maxAge: 30 * 24 * 60 * 60 * 1000,
    });

    return res.status(200).json({
      success: true,
      message: 'Access token refreshed successfully.',
      data: {
        accessToken,
        user: {
          id: user.id,
          name: user.name,
          mobile: user.mobile,
        },
      },
    });
  } catch (error) {
    if (error.statusCode) {
      return res.status(error.statusCode).json({
        success: false,
        message: error.message,
      });
    }

    next(error);
  }
};

export const logoutUser = async (req, res, next) => {
  try {
    const refreshToken = req.cookies?.refreshToken;

    if (refreshToken) {
      const refreshTokenHash = hashRefreshToken(refreshToken);

      await executeQuery(
        `UPDATE user_sessions
         SET revoked_at = NOW()
         WHERE user_id = ?
           AND refresh_token_hash = ?
           AND revoked_at IS NULL`,
        [req.user.id, refreshTokenHash],
      );
    }

    res.clearCookie('refreshToken', {
      httpOnly: true,
      secure: env.nodeEnv === 'production',
      sameSite: 'lax',
      path: '/api/auth',
    });

    return res.status(200).json({
      success: true,
      message: 'Logged out successfully.',
    });
  } catch (error) {
    next(error);
  }
};


