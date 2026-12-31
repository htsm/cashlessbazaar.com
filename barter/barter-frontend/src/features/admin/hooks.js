import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { adminApi } from './api'
import { useAdminAuthStore } from '@/store/admin-auth-store'

export function useAdminSendOtp() {
  return useMutation({
    mutationFn: (mobile) => adminApi.sendOtp(mobile),
    onSuccess: (res) => toast.success(res.message || 'Admin OTP sent.'),
    onError: (err) => toast.error(err.message),
  })
}

export function useAdminLogin() {
  const navigate = useNavigate()
  const setSession = useAdminAuthStore((s) => s.setSession)

  return useMutation({
    mutationFn: (payload) => adminApi.login(payload),
    onSuccess: (res) => {
      const data = res.data || {}
      setSession({
        accessToken: data.accessToken || data.token,
        admin: data.admin,
      })
      toast.success(res.message || 'Admin signed in.')
      navigate('/admin/listings', { replace: true })
    },
    onError: (err) => toast.error(err.message),
  })
}

export function useAdminLogout() {
  const navigate = useNavigate()
  const clearSession = useAdminAuthStore((s) => s.clearSession)

  return useMutation({
    mutationFn: () => adminApi.logout(),
    onSettled: () => {
      clearSession()
      toast.success('Admin signed out.')
      navigate('/admin/login', { replace: true })
    },
  })
}

export function useAdminCategories() {
  return useQuery({
    queryKey: ['admin-categories'],
    queryFn: async () => {
      const res = await adminApi.getCategories()
      return Array.isArray(res.data) ? res.data : res.data?.categories || []
    },
  })
}

export function useSaveCategory() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, payload }) =>
      id ? adminApi.updateCategory(id, payload) : adminApi.createCategory(payload),
    onSuccess: (res) => {
      qc.invalidateQueries({ queryKey: ['admin-categories'] })
      qc.invalidateQueries({ queryKey: ['categories'] })
      toast.success(res.message || 'Category saved.')
    },
    onError: (err) => toast.error(err.message),
  })
}

export function useDeleteCategory() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id) => adminApi.deleteCategory(id),
    onSuccess: (res) => {
      qc.invalidateQueries({ queryKey: ['admin-categories'] })
      qc.invalidateQueries({ queryKey: ['categories'] })
      toast.success(res.message || 'Category deleted.')
    },
    onError: (err) => toast.error(err.message),
  })
}

export function usePendingListings() {
  return useQuery({
    queryKey: ['admin-pending-listings'],
    queryFn: async () => {
      const res = await adminApi.getPendingListings()
      return Array.isArray(res.data) ? res.data : []
    },
  })
}

export function useApproveListing() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id) => adminApi.approveListing(id),
    onSuccess: (res) => {
      qc.invalidateQueries({ queryKey: ['admin-pending-listings'] })
      qc.invalidateQueries({ queryKey: ['catalog'] })
      toast.success(res.message || 'Listing approved.')
    },
    onError: (err) => toast.error(err.message),
  })
}

export function useRejectListing() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, reason }) => adminApi.rejectListing(id, reason),
    onSuccess: (res) => {
      qc.invalidateQueries({ queryKey: ['admin-pending-listings'] })
      toast.success(res.message || 'Listing rejected.')
    },
    onError: (err) => toast.error(err.message),
  })
}
