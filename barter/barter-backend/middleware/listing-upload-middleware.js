
import multer from 'multer';
import path from 'node:path';
import fs from 'node:fs';
import crypto from 'node:crypto';

const uploadDirectory = path.resolve('uploads/listings');

fs.mkdirSync(uploadDirectory, { recursive: true });

const allowedMimeTypes = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
};

const storage = multer.diskStorage({
  destination: (req, file, callback) => {
    callback(null, uploadDirectory);
  },

  filename: (req, file, callback) => {
    const extension = allowedMimeTypes[file.mimetype];
    const uniqueName = `${Date.now()}-${crypto.randomUUID()}${extension}`;

    callback(null, uniqueName);
  },
});

const fileFilter = (req, file, callback) => {
  if (!allowedMimeTypes[file.mimetype]) {
    const error = new Error(
      'Only JPEG, PNG and WebP images are allowed.',
    );

    error.code = 'INVALID_IMAGE_TYPE';

    return callback(error);
  }

  callback(null, true);
};

export const uploadListingImages = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024,
    files: 10,
  },
}).array('images', 10);
