
import api from './axios';

// Get logged-in user's profile
export const getUserProfileApi = async () => {
  const response = await api.get('/users/profile');
  return response.data;
};

// Update logged-in user's profile
export const updateUserProfileApi = async (profileData) => {
  const response = await api.put('/users/profile', profileData);
  return response.data;
};
