import { apiClient } from '@/api/client'

export const catalogApi = {
  list: (params) => apiClient.get('/catalog', { params }).then((r) => r.data),
  getById: (id) => apiClient.get(`/catalog/${id}`).then((r) => r.data),
}
