
import dotenv from 'dotenv';

dotenv.config();

// Parse multiple frontend origins from .env
const getAllowedOrigins = (value, fallback) => {
  return (value || fallback)
    .split(',')
    .map((origin) => origin.trim().replace(/\/$/, ''))
    .filter(Boolean);
};

export const env = {
  // Application
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT) || 5000,

  // Frontend URLs (supports multiple origins)
  clientUrls: getAllowedOrigins(
    process.env.CLIENT_URL,
    'http://localhost:5173',
  ),

  // Admin panel URLs (supports multiple origins)
  adminClientUrls: getAllowedOrigins(
    process.env.ADMIN_CLIENT_URL,
    'http://localhost:5174',
  ),

  // Database
  database: {
    host: process.env.DB_HOST || '127.0.0.1',
    port: Number(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'barter_marketplace',
    connectionLimit: Number(process.env.DB_CONNECTION_LIMIT) || 10,
  },

  // JWT
  jwt: {
    userSecret: process.env.JWT_USER_SECRET,
    adminSecret: process.env.JWT_ADMIN_SECRET,
    expiresIn: process.env.JWT_EXPIRES_IN || '1d',
  },
};
