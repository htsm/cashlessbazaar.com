
import api from './axios';

// Public listing APIs will be added when the backend
// public browsing endpoints are implemented.

export const getProductListingApi = async (id) => {
  const response = await api.get(`/listings/${id}`);
  return response.data;
};
