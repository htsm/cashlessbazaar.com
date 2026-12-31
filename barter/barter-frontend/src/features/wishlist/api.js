import { apiClient } from '@/api/client'

export const wishlistApi = {
  getAll: () => apiClient.get('/wishlist').then((r) => r.data),
  add: (listingId) => apiClient.post(`/wishlist/${listingId}`).then((r) => r.data),
  remove: (listingId) => apiClient.delete(`/wishlist/${listingId}`).then((r) => r.data),
}
