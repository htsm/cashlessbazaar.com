
import express from 'express';

import {
  getPublicCategories,
} from '../controllers/category-controller.js';

const router = express.Router();

// Public category routes.
router.get('/', getPublicCategories);

export default router;
