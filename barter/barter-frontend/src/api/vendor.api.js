
import api from './axios';

// Create vendor profile
export const createVendorProfileApi = async (vendorData) => {
  const response = await api.post('/vendors/profile', vendorData);
  return response.data;
};

// Get vendor profile
export const getVendorProfileApi = async () => {
  const response = await api.get('/vendors/profile');
  return response.data;
};

// Update vendor profile
export const updateVendorProfileApi = async (vendorData) => {
  const response = await api.put('/vendors/profile', vendorData);
  return response.data;
};
