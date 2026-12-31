import { searchCatalog, getPublicListing } from '../services/catalog-service.js';

export const getCatalog = async (req, res, next) => {
  try {
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 20));
    const result = await searchCatalog({ ...req.query, page, limit });
    res.status(200).json({ success: true, message: 'Catalog fetched successfully.', data: result });
  } catch (error) {
    next(error);
  }
};

export const getCatalogItem = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isSafeInteger(id) || id <= 0) {
      return res.status(400).json({ success: false, message: 'Invalid listing ID.' });
    }
    const listing = await getPublicListing(id);
    if (!listing) return res.status(404).json({ success: false, message: 'Listing not found.' });
    res.status(200).json({ success: true, message: 'Listing fetched successfully.', data: listing });
  } catch (error) {
    next(error);
  }
};
