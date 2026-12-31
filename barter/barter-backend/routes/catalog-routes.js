import express from 'express';
import { getCatalog, getCatalogItem } from '../controllers/catalog-controller.js';

const router = express.Router();

router.get('/', getCatalog);
router.get('/:id', getCatalogItem);

export default router;
