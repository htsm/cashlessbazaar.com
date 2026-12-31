import {
  create
} from 'zustand';

import {
  configureApiAuth
} from '../../../api/axios.js';

import {
  sendOtp as sendOtpRequest,
  verifyOtp as verifyOtpRequest,
  refreshAccessToken as refreshAccessTokenRequest,
  getCurrentUser,
  logout as logoutRequest,
} from '../services/authService.js';

let initializeAuthPromise = null;

const useAuthStore = create((set, get) => ({
  user: null,
  accessToken: null,
  isAuthenticated: false,
  isLoading: false,
  isInitializing: true,
  otpSent: false,
  error: null,

  sendOtp: async (mobile) => {
    set({
      isLoading: true,
      error: null
    });

    try {
      const response = await sendOtpRequest(mobile);

      set({
        otpSent: true,
        isLoading: false
      });

      return response;
    } catch (error) {
      set({
        isLoading: false,
        error: error.response?.data?.message || 'Unable to send OTP.',
      });

      throw error;
    }
  },

  verifyOtp: async (mobile, otp) => {
    set({
      isLoading: true,
      error: null
    });

    try {
      const response = await verifyOtpRequest(mobile, otp);
      const { user, accessToken } = response.data;

      set({
        user,
        accessToken,
        isAuthenticated: true,
        isLoading: false,
        otpSent: false,
      });

      return response;
    } catch (error) {
      set({
        isLoading: false,
        error: error.response?.data?.message || 'OTP verification failed.',
      });

      throw error;
    }
  },

  refreshSession: async () => {
    try {
      const response = await refreshAccessTokenRequest();
      const { user, accessToken } = response.data;

      set({
        user,
        accessToken,
        isAuthenticated: true,
      });

      return accessToken;
    } catch {
      set({
        user: null,
        accessToken: null,
        isAuthenticated: false,
      });

      return null;
    }
  },

  initializeAuth: () => {
    if (initializeAuthPromise) return initializeAuthPromise;

    set({ isInitializing: true });

    initializeAuthPromise = (async () => {
      try {
        const token = await get().refreshSession();

        if (token) {
          await get().fetchCurrentUser();
        }
      } catch {
        set({
          user: null,
          accessToken: null,
          isAuthenticated: false,
        });
      } finally {
        set({ isInitializing: false });
        initializeAuthPromise = null;
      }
    })();

    return initializeAuthPromise;
  },

  fetchCurrentUser: async () => {
    if (!get().accessToken) return null;

    const response = await getCurrentUser();
    const user = response.data.user;

    set({
      user,
      isAuthenticated: true,
    });

    return user;
  },

  logout: async () => {
    try {
      if (get().accessToken) {
        await logoutRequest();
      }
    } finally {
      set({
        user: null,
        accessToken: null,
        isAuthenticated: false,
        otpSent: false,
        error: null,
      });
    }
  },

  setUser: (userData) => set({
    user: userData
  }),

  clearError: () => set({
    error: null
  }),
}));

// Connect Axios with Zustand
configureApiAuth({
  getAccessToken: () => useAuthStore.getState().accessToken,

  onTokenRefreshed: (accessToken, user) => {
    useAuthStore.setState({
      accessToken,
      user,
      isAuthenticated: true,
    });
  },

  onAuthFailure: () => {
    useAuthStore.setState({
      user: null,
      accessToken: null,
      isAuthenticated: false,
    });
  },
});

export default useAuthStore;
