import { apiClient } from '@/api/client'

export const cartApi = {
  getCart: () => apiClient.get('/cart').then((r) => r.data),
  addItem: (listing_id, quantity = 1) =>
    apiClient.post('/cart/items', { listing_id, quantity }).then((r) => r.data),
  updateQty: (listingId, quantity) =>
    apiClient.patch(`/cart/items/${listingId}`, { quantity }).then((r) => r.data),
  removeItem: (listingId) =>
    apiClient.delete(`/cart/items/${listingId}`).then((r) => r.data),
  checkout: (address_id) =>
    apiClient.post('/cart/checkout', { address_id }).then((r) => r.data),

  getOrders: () => apiClient.get('/orders').then((r) => r.data),
  getSales: () => apiClient.get('/orders/sales').then((r) => r.data),
  payOrder: (id) => apiClient.post(`/orders/${id}/pay`).then((r) => r.data),
  updateOrderStatus: (id, status) =>
    apiClient.patch(`/orders/${id}/status`, { status }).then((r) => r.data),
}
