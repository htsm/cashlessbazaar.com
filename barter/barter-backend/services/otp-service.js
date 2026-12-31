
import crypto from 'crypto';
import bcrypt from 'bcryptjs';

import { env } from '../config/env.js';
import { executeTransaction } from './mysql-services.js';

const OTP_EXPIRY_MINUTES = 5;
const OTP_MAX_ATTEMPTS = 5;
const OTP_HASH_ROUNDS = 10;

// Generate and save a new OTP
export const generateAndSaveOtp = async (mobile, purpose = 'login') => {
  if (!mobile) {
    throw new Error('Mobile number is required.');
  }

  if (!['login', 'registration'].includes(purpose)) {
    throw new Error('Invalid OTP purpose.');
  }

  // SMS delivery is not configured yet.
  if (env.nodeEnv !== 'development') {
    throw new Error('SMS provider is not configured.');
  }

  // Generate a cryptographically secure six-digit OTP.
//   const otp = crypto.randomInt(100000, 1000000).toString();
const otp = '123456';

  // Never store the original OTP in the database.
  const otpHash = await bcrypt.hash(otp, OTP_HASH_ROUNDS);

  const result = await executeTransaction(async (connection) => {
    // Expire previous unused OTPs for this mobile and purpose.
    await connection.execute(
      `UPDATE otp_verifications
       SET expires_at = NOW()
       WHERE mobile = ?
         AND purpose = ?
         AND verified_at IS NULL
         AND expires_at > NOW()`,
      [mobile, purpose],
    );

    // Save the new OTP hash.
    const [insertResult] = await connection.execute(
      `INSERT INTO otp_verifications
        (mobile, otp_hash, purpose, expires_at, max_attempts)
       VALUES (?, ?, ?, DATE_ADD(NOW(), INTERVAL ? MINUTE), ?)`,
      [
        mobile,
        otpHash,
        purpose,
        OTP_EXPIRY_MINUTES,
        OTP_MAX_ATTEMPTS,
      ],
    );

    return insertResult;
  });

  return {
    otpId: result.insertId,
    expiresIn: OTP_EXPIRY_MINUTES * 60,

    // Development-only. Never expose this in production.
    ...(env.nodeEnv === 'development' && {
      developmentOtp: otp,
    }),
  };
};

export const verifyOtp = async (mobile, otp, purpose = 'login') => {
  if (!mobile || !otp) {
    throw new Error('Mobile number and OTP are required.');
  }

  if (!/^\d{6}$/.test(otp)) {
    throw new Error('OTP must contain exactly 6 digits.');
  }

  if (!['login', 'registration'].includes(purpose)) {
    throw new Error('Invalid OTP purpose.');
  }

  const result = await executeTransaction(async (connection) => {
    // Get the latest unused OTP and lock its row.
    const [rows] = await connection.execute(
      `SELECT
          id,
          otp_hash,
          expires_at,
          attempts,
          max_attempts,
          verified_at
       FROM otp_verifications
       WHERE mobile = ?
         AND purpose = ?
       ORDER BY id DESC
       LIMIT 1
       FOR UPDATE`,
      [mobile, purpose],
    );

    if (rows.length === 0) {
      return { status: 'not_found' };
    }

    const record = rows[0];

    if (record.verified_at !== null) {
      return { status: 'already_used' };
    }

    if (new Date(record.expires_at).getTime() <= Date.now()) {
      return { status: 'expired' };
    }

    if (record.attempts >= record.max_attempts) {
      return { status: 'attempts_exceeded' };
    }

    // Compare submitted OTP with the stored bcrypt hash.
    const isValid = await bcrypt.compare(otp, record.otp_hash);

    if (!isValid) {
      const newAttempts = record.attempts + 1;

      await connection.execute(
        `UPDATE otp_verifications
         SET attempts = ?
         WHERE id = ?`,
        [newAttempts, record.id],
      );

      return {
        status: newAttempts >= record.max_attempts
          ? 'attempts_exceeded'
          : 'invalid',
        remainingAttempts: record.max_attempts - newAttempts,
      };
    }

    // Mark OTP as successfully verified.
    await connection.execute(
      `UPDATE otp_verifications
       SET verified_at = NOW()
       WHERE id = ?`,
      [record.id],
    );

    return {
      status: 'success',
      otpId: record.id,
      mobile,
      purpose,
    };
  });

  // Throw errors only after the transaction commits,
  // so failed-attempt increments are not rolled back.
  const errorMessages = {
    not_found: 'No OTP found. Please request a new OTP.',
    already_used: 'This OTP has already been used.',
    expired: 'OTP has expired. Please request a new OTP.',
    attempts_exceeded: 'Maximum OTP attempts exceeded. Request a new OTP.',
    invalid: 'Invalid OTP.',
  };

  if (result.status !== 'success') {
    const error = new Error(errorMessages[result.status]);
    error.code = result.status.toUpperCase();
    error.remainingAttempts = result.remainingAttempts;
    throw error;
  }

  return result;
};
