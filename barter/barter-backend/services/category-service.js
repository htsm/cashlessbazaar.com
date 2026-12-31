
import { executeQuery } from './mysql-services.js';

// Retrieve public categories and build their nested hierarchy.
export const getPublicCategoryTree = async (categoryType) => {
  const categories = await executeQuery(
    `SELECT
       id,
       parent_id,
       category_type,
       title,
       subtitle,
       description,
       order_no,
       slug,
       image,
       category_banner_image,
       is_active,
       can_be_access
     FROM categories
     WHERE category_type = ?
       AND is_active = 1
       AND is_deleted = 0
       AND can_be_access = 1
     ORDER BY order_no ASC, title ASC`,
    [categoryType],
  );

  // Create a lookup map for every category.
  const categoryMap = new Map();

  for (const category of categories) {
    categoryMap.set(String(category.id), {
      ...category,
      children: [],
    });
  }

  // Build the parent-child relationships.
  const tree = [];

  for (const category of categoryMap.values()) {
    if (category.parent_id === null) {
      tree.push(category);
      continue;
    }

    const parent = categoryMap.get(String(category.parent_id));

    if (parent) {
      parent.children.push(category);
    }
  }

  return tree;
};
