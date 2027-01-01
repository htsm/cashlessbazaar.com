import axios from 'axios'
import { API_URL } from '@/lib/constants'
import { normalizeApiError } from '@/lib/format'
import { useAdminAuthStore } from '@/store/admin-auth-store'

export const adminClient = axios.create({
  baseURL: API_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
})

let adminRefreshPromise = null

export async function refreshAdminToken() {
  if (!adminRefreshPromise) {
    adminRefreshPromise = axios
      .post(`${API_URL}/admin/auth/refresh`, {}, { withCredentials: true })
      .then((res) => {
        const data = res.data?.data || {}
        const token = data.accessToken || data.token || null
        if (token) {
          useAdminAuthStore.getState().setSession({
            accessToken: token,
            admin: data.admin,
          })
        }
        return token
      })
      .catch(() => {
        useAdminAuthStore.getState().clearSession()
        return null
      })
      .finally(() => {
        adminRefreshPromise = null
      })
  }
  return adminRefreshPromise
}

adminClient.interceptors.request.use((config) => {
  const token = useAdminAuthStore.getState().accessToken
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

adminClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config
    const isAuthEndpoint =
      original?.url?.includes('/admin/auth/refresh') ||
      original?.url?.includes('/admin/auth/login') ||
      original?.url?.includes('/admin/auth/send-otp')

    if (
      error.response?.status === 401 &&
      original &&
      !original._retry &&
      !isAuthEndpoint
    ) {
      original._retry = true
      const newToken = await refreshAdminToken()
      if (newToken) {
        original.headers.Authorization = `Bearer ${newToken}`
        return adminClient(original)
      }
    }

    return Promise.reject(normalizeApiError(error))
  },
)
