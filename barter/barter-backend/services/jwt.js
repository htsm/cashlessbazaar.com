
import jwt from 'jsonwebtoken';
import crypto from 'crypto';

import { env } from '../config/env.js';

// Generate user access token
export const generateUserAccessToken = (user) => {
  if (!env.jwt.userSecret) {
    throw new Error('JWT_USER_SECRET is not configured.');
  }

  return jwt.sign(
    {
      sub: String(user.id),
      type: 'user',
    },
    env.jwt.userSecret,
    {
      expiresIn: env.jwt.expiresIn,
    },
  );
};

// Verify user access token
export const verifyUserAccessToken = (token) => {
  if (!env.jwt.userSecret) {
    throw new Error('JWT_USER_SECRET is not configured.');
  }

  const payload = jwt.verify(token, env.jwt.userSecret);

  if (payload.type !== 'user') {
    throw new Error('Invalid token type.');
  }

  return payload;
};

// Generate a secure refresh token
export const generateRefreshToken = () => {
  return crypto.randomBytes(64).toString('hex');
};

// Hash refresh token before storing it in the database
export const hashRefreshToken = (token) => {
  return crypto
    .createHash('sha256')
    .update(token)
    .digest('hex');
};

// Compare a refresh token with its stored hash
export const verifyRefreshToken = (token, storedHash) => {
  const tokenHash = Buffer.from(hashRefreshToken(token), 'hex');
  const databaseHash = Buffer.from(storedHash, 'hex');

  if (tokenHash.length !== databaseHash.length) {
    return false;
  }

  return crypto.timingSafeEqual(tokenHash, databaseHash);
};

export const generateAdminAccessToken = (admin) => {
  if (!env.jwt.adminSecret) {
    throw new Error('JWT_ADMIN_SECRET is not configured.');
  }
  return jwt.sign(
    { sub: String(admin.id), type: 'admin' },
    env.jwt.adminSecret,
    { expiresIn: env.jwt.expiresIn },
  );
};

export const verifyAdminAccessToken = (token) => {
  if (!env.jwt.adminSecret) {
    throw new Error('JWT_ADMIN_SECRET is not configured.');
  }
  const payload = jwt.verify(token, env.jwt.adminSecret);
  if (payload.type !== 'admin') {
    throw new Error('Invalid token type.');
  }
  return payload;
};
