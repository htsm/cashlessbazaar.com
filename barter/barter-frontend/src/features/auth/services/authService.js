
import {
  sendOtpApi,
  verifyOtpApi,
  refreshTokenApi,
  getCurrentUserApi,
  logoutApi,
} from '../../../api/auth.api.js';

export const sendOtp = async (mobile) => {
  const response = await sendOtpApi(mobile);
  return response.data;
};

export const verifyOtp = async (mobile, otp) => {
  const response = await verifyOtpApi(mobile, otp);
  return response.data;
};

export const refreshAccessToken = async () => {
  const response = await refreshTokenApi();
  return response.data;
};

export const getCurrentUser = async () => {
  const response = await getCurrentUserApi();
  return response.data;
};

export const logout = async () => {
  const response = await logoutApi();
  return response.data;
};
