
import api from './axios';

export const getMyListingsApi = async () => {
  const response = await api.get('/listings/my');
  return response.data;
};

export const createListingApi = async (listingData) => {
  const response = await api.post('/listings', listingData);
  return response.data;
};

export const getListingByIdApi = async (id) => {
  const response = await api.get(`/listings/${id}`);
  return response.data;
};

export const updateListingApi = async (id, listingData) => {
  const response = await api.put(`/listings/${id}`, listingData);
  return response.data;
};

export const deleteListingApi = async (id) => {
  const response = await api.delete(`/listings/${id}`);
  return response.data;
};

export const submitListingApi = async (id) => {
  const response = await api.patch(`/listings/${id}/submit`);
  return response.data;
};
