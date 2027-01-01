import { adminClient } from '@/api/admin-client'

export const adminApi = {
  login: (payload) =>
    adminClient.post('/admin/auth/login', payload).then((r) => r.data),
  logout: () => adminClient.post('/admin/auth/logout').then((r) => r.data),

  getCategories: () => adminClient.get('/categories').then((r) => r.data),
  createCategory: (payload) =>
    adminClient.post('/admin/categories', payload).then((r) => r.data),
  updateCategory: (id, payload) =>
    adminClient.put(`/admin/categories/${id}`, payload).then((r) => r.data),
  deleteCategory: (id) =>
    adminClient.delete(`/admin/categories/${id}`).then((r) => r.data),

  getPendingListings: () =>
    adminClient.get('/admin/listings/pending').then((r) => r.data),
  approveListing: (id) =>
    adminClient.post(`/admin/listings/${id}/approve`).then((r) => r.data),
  rejectListing: (id, reason) =>
    adminClient.post(`/admin/listings/${id}/reject`, { reason }).then((r) => r.data),

  getDashboard: () => adminClient.get('/admin/dashboard').then((r) => r.data),
  getPlans: () => adminClient.get('/admin/plans').then((r) => r.data),
  getSubscribers: () => adminClient.get('/admin/subscribers').then((r) => r.data),
  createPlan: (payload) => adminClient.post('/admin/plans', payload).then((r) => r.data),
}
