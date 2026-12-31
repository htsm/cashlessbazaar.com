
import { getPublicCategoryTree } from '../services/category-service.js';

// Get public product or service categories.
export const getPublicCategories = async (req, res, next) => {
  try {
    const { type } = req.query;

    // When type is omitted, return both product and service categories.
    if (!type) {
      const [products, services] = await Promise.all([
        getPublicCategoryTree('product'),
        getPublicCategoryTree('service'),
      ]);
      const flatten = (nodes) =>
        nodes.flatMap((n) => {
          const { children, ...rest } = n;
          return [rest, ...(Array.isArray(children) ? flatten(children) : [])];
        });

      return res.status(200).json({
        success: true,
        message: 'All categories retrieved successfully.',
        data: {
          categories: [...flatten(products), ...flatten(services)],
        },
      });
    }

    // Validate category type.
    if (!['product', 'service'].includes(type)) {
      return res.status(400).json({
        success: false,
        message: 'Category type must be either product or service.',
      });
    }

    const categories = await getPublicCategoryTree(type);

    return res.status(200).json({
      success: true,
      message: `${type} categories retrieved successfully.`,
      data: {
        category_type: type,
        categories,
      },
    });
  } catch (error) {
    next(error);
  }
};
