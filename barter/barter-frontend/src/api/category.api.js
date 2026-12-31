
import api from './axios';

// Get product categories.
export const getProductCategoriesApi = async () => {
  const response = await api.get('/categories', {
    params: {
      type: 'product',
    },
  });

  return response.data;
};

// Get service categories.
export const getServiceCategoriesApi = async () => {
  const response = await api.get('/categories', {
    params: {
      type: 'service',
    },
  });

  return response.data;
};
