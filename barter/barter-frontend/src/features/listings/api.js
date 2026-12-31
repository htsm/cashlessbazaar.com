import { apiClient } from '@/api/client'

export const listingsApi = {
  getCategories: () => apiClient.get('/categories').then((r) => r.data),
  getMine: (params) => apiClient.get('/listings/mine', { params }).then((r) => r.data),
  getById: (id) => apiClient.get(`/listings/${id}`).then((r) => r.data),

  create: (payload, files = []) => {
    const formData = new FormData()
    Object.entries(payload).forEach(([key, value]) => {
      if (value === undefined || value === null || value === '') return
      if (typeof value === 'object') {
        formData.append(key, JSON.stringify(value))
      } else {
        formData.append(key, String(value))
      }
    })
    files.forEach((file) => formData.append('images', file))
    return apiClient
      .post('/listings', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      .then((r) => r.data)
  },

  update: (id, payload) =>
    apiClient.put(`/listings/${id}`, payload).then((r) => r.data),

  remove: (id) => apiClient.delete(`/listings/${id}`).then((r) => r.data),

  submit: (id) => apiClient.patch(`/listings/${id}/submit`).then((r) => r.data),

  uploadImages: (id, files = []) => {
    const formData = new FormData()
    files.forEach((file) => formData.append('images', file))
    return apiClient
      .post(`/listings/${id}/images`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      .then((r) => r.data)
  },

  deleteImage: (id, imageId) =>
    apiClient.delete(`/listings/${id}/images/${imageId}`).then((r) => r.data),

  setPrimaryImage: (id, imageId) =>
    apiClient
      .patch(`/listings/${id}/images/${imageId}/primary`)
      .then((r) => r.data),
}
