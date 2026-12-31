import { apiClient } from '@/api/client'

export const authApi = {
  sendOtp: (mobile) =>
    apiClient.post('/auth/send-otp', { mobile }).then((r) => r.data),
  verifyOtp: (mobile, otp) =>
    apiClient.post('/auth/verify-otp', { mobile, otp }).then((r) => r.data),
  me: () => apiClient.get('/auth/me').then((r) => r.data),
  logout: () => apiClient.post('/auth/logout').then((r) => r.data),
}
