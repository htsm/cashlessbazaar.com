
import express from 'express';
import http from 'node:http';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import path from 'node:path';
import multer from 'multer';

import { env } from './config/env.js';
import { testDatabaseConnection } from './config/dbConnect.js';
import { authenticateUser } from './middleware/auth-middleware.js';

import authRoutes from './routes/auth-routes.js';
import userRoutes from './routes/user-routes.js';
import vendorRoutes from './routes/vendor-routes.js';
import categoryRoutes from './routes/category-routes.js';
import listingRoutes from './routes/listing-routes.js';
import { apiRateLimiter } from './middleware/rate-limit-middleware.js';
import { sendSuccess } from './utils/responses.js';
import adminAuthRoutes from './routes/admin-auth-routes.js';
import adminCategoryRoutes from './routes/admin-category-routes.js';
import catalogRoutes from './routes/catalog-routes.js';
import wishlistRoutes from './routes/wishlist-routes.js';
import adminListingRoutes from './routes/admin-listing-routes.js';
import cartRoutes from './routes/cart-routes.js';
import orderRoutes from './routes/order-routes.js';
import chatRoutes from './routes/chat-routes.js';
import auctionRoutes from './routes/auction-routes.js';
import membershipRoutes from './routes/membership-routes.js';
import trustRoutes from './routes/trust-routes.js';
import adminManageRoutes from './routes/admin-manage-routes.js';
import contactRoutes from './routes/contact-routes.js';
import { startAuctionWorker } from './jobs/auction-worker.js';
import paymentRoutes from './routes/payment-routes.js';
import { initSocket } from './socket/socket-server.js';

const app = express();

app.set('trust proxy', 1);

// Security middleware
app.use(
  helmet({
    crossOriginResourcePolicy: {
      policy: 'cross-origin',
    },
  }),
);

// CORS configuration
const allowedOrigins = [
  ...env.clientUrls,
  ...env.adminClientUrls,
];

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error('Not allowed by CORS'));
    },
    credentials: true,
  }),
);

// Request parsing
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(apiRateLimiter);

// Serve uploaded images
app.use('/uploads', express.static(path.resolve('uploads')));

app.get('/api/health', (_req, res) => {
  sendSuccess(res, 200, 'Service is healthy.', {
    status: 'ok',
    timestamp: new Date().toISOString(),
  });
});

// Authentication routes
app.use('/api/auth', authRoutes);

// Authenticated user information
app.get('/api/auth/me', authenticateUser, (req, res) => {
  return res.status(200).json({
    success: true,
    message: 'Authenticated user retrieved successfully.',
    data: {
      user: req.user,
    },
  });
});

// Application routes
app.use('/api/users', userRoutes);
app.use('/api/vendors', vendorRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/listings', listingRoutes);
app.use('/api/admin/auth', adminAuthRoutes);
app.use('/api/admin/categories', adminCategoryRoutes);
app.use('/api/catalog', catalogRoutes);
app.use('/api/wishlist', wishlistRoutes);
app.use('/api/admin/listings', adminListingRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/auctions', auctionRoutes);
app.use('/api/plans', membershipRoutes);
app.use('/api/trust', trustRoutes);
app.use('/api/admin', adminManageRoutes);
app.use('/api', contactRoutes);
app.use('/api', paymentRoutes);

// Unknown API endpoint
app.use((req, res) => {
  return res.status(404).json({
    success: false,
    message: 'API endpoint not found.',
  });
});

// Global error handler
app.use((error, req, res, _next) => {
  console.error('Application error:', error.message);

  // Multer upload errors
  if (error instanceof multer.MulterError) {
    if (error.code === 'LIMIT_FILE_SIZE') {
      return res.status(413).json({
        success: false,
        message: 'Each image must not exceed 5 MB.',
      });
    }

    if (
      error.code === 'LIMIT_FILE_COUNT' ||
      error.code === 'LIMIT_UNEXPECTED_FILE'
    ) {
      return res.status(400).json({
        success: false,
        message: 'You can upload a maximum of 10 images.',
      });
    }

    return res.status(400).json({
      success: false,
      message: 'Invalid image upload.',
    });
  }

  // Unsupported image type
  if (error.code === 'INVALID_IMAGE_TYPE') {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }

  // Application and database errors
  const statusCode = error.statusCode || 500;

  return res.status(statusCode).json({
    success: false,
    message:
      statusCode < 500
        ? error.message
        : 'Internal server error.',
  });
});

// Start application
const startServer = async () => {
  try {
    await testDatabaseConnection();
    startAuctionWorker(15000);

    const httpServer = http.createServer(app);
    initSocket(httpServer);

    httpServer.listen(env.port, () => {
      console.log(`Server running at http://localhost:${env.port}`);
      console.log(
        `Health API: http://localhost:${env.port}/api/health`,
      );
      console.log('Socket.IO realtime chat is ready.');
    });
  } catch (error) {
    console.error(
      'Application startup failed:',
      error.message,
    );

    process.exit(1);
  }
};

startServer();
