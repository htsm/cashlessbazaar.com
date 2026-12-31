import { apiClient } from '@/api/client'

export const profileApi = {
  getProfile: () => apiClient.get('/users/me').then((r) => r.data),
  updateProfile: (payload) => apiClient.put('/users/me', payload).then((r) => r.data),
  uploadPhoto: (file) => {
    const formData = new FormData()
    formData.append('photo', file)
    return apiClient
      .post('/users/me/photo', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      .then((r) => r.data)
  },

  getVendor: () => apiClient.get('/vendors/me').then((r) => r.data),
  createVendor: (payload) => apiClient.post('/vendors/me', payload).then((r) => r.data),
  updateVendor: (payload) => apiClient.put('/vendors/me', payload).then((r) => r.data),

  getAddresses: () => apiClient.get('/users/me/addresses').then((r) => r.data),
  createAddress: (payload) => apiClient.post('/users/me/addresses', payload).then((r) => r.data),
  updateAddress: (id, payload) =>
    apiClient.put(`/users/me/addresses/${id}`, payload).then((r) => r.data),
  deleteAddress: (id) =>
    apiClient.delete(`/users/me/addresses/${id}`).then((r) => r.data),
}
