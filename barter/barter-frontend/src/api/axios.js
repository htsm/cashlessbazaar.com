
import axios from 'axios';

const baseURL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Authentication handlers connected to Zustand
let getAccessToken = () => null;
let onTokenRefreshed = () => {};
let onAuthFailure = () => {};

export const configureApiAuth = (handlers) => {
  getAccessToken = handlers.getAccessToken || getAccessToken;
  onTokenRefreshed = handlers.onTokenRefreshed || onTokenRefreshed;
  onAuthFailure = handlers.onAuthFailure || onAuthFailure;
};

// Attach access token to outgoing requests
api.interceptors.request.use((config) => {
  const token = getAccessToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  // Let the browser set the multipart boundary for FormData.
  if (config.data instanceof FormData) {
    delete config.headers['Content-Type'];
  }

  return config;
});

// Refresh token handling
let refreshPromise = null;

api.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config;

    if (!originalRequest || error.response?.status !== 401) {
      return Promise.reject(error);
    }

    // Do not refresh authentication-related requests
    const excludedUrls = [
      '/auth/send-otp',
      '/auth/verify-otp',
      '/auth/refresh',
      '/auth/logout',
    ];

    const isExcluded = excludedUrls.some((url) =>
      originalRequest.url?.includes(url),
    );

    if (originalRequest._retry || isExcluded) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    try {
      // Share one refresh request between simultaneous 401 responses
      if (!refreshPromise) {
        refreshPromise = axios
          .post(
            `${baseURL}/auth/refresh`,
            {},
            {
              withCredentials: true,
              headers: {
                'Content-Type': 'application/json',
              },
            },
          )
          .then((response) => {
            const { accessToken, user } = response.data.data;

            onTokenRefreshed(accessToken, user);

            return accessToken;
          })
          .finally(() => {
            refreshPromise = null;
          });
      }

      const newAccessToken = await refreshPromise;

      originalRequest.headers = originalRequest.headers || {};
      originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

      return api(originalRequest);
    } catch (refreshError) {
      onAuthFailure();
      return Promise.reject(refreshError);
    }
  },
);

export default api;
