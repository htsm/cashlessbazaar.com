
import api from './axios.js';

export const sendOtpApi = (mobile) =>
  api.post('/auth/send-otp', { mobile });

export const verifyOtpApi = (mobile, otp) =>
  api.post('/auth/verify-otp', { mobile, otp });

export const refreshTokenApi = () =>
  api.post('/auth/refresh');

export const getCurrentUserApi = () =>
  api.get('/auth/me');

export const logoutApi = () =>
  api.post('/auth/logout');
