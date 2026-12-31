import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import multer from 'multer';

const uploadDirectory = path.resolve('uploads/profiles');
fs.mkdirSync(uploadDirectory, { recursive: true });

const extensions = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
};

export const profileUpload = multer({
  storage: multer.diskStorage({
    destination: (_req, _file, callback) => callback(null, uploadDirectory),
    filename: (_req, file, callback) => {
      const extension = extensions[file.mimetype];
      callback(null, `${Date.now()}-${crypto.randomUUID()}${extension}`);
    },
  }),
  fileFilter: (_req, file, callback) => {
    if (!extensions[file.mimetype]) {
      const error = new Error('Only JPEG, PNG and WebP images are allowed.');
      error.code = 'INVALID_IMAGE_TYPE';
      return callback(error);
    }
    callback(null, true);
  },
  limits: { fileSize: 5 * 1024 * 1024, files: 1 },
});
