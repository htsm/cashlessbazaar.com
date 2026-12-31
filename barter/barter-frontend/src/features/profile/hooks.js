import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { profileApi } from './api'
import { useAuthStore } from '@/store/auth-store'

export function useProfile() {
  return useQuery({
    queryKey: ['profile'],
    queryFn: async () => {
      const res = await profileApi.getProfile()
      return res.data?.user || res.data
    },
  })
}

export function useUpdateProfile() {
  const qc = useQueryClient()
  const setUser = useAuthStore((s) => s.setUser)
  return useMutation({
    mutationFn: (payload) => profileApi.updateProfile(payload),
    onSuccess: (res) => {
      const user = res.data?.user || res.data
      if (user) setUser(user)
      qc.invalidateQueries({ queryKey: ['profile'] })
      toast.success(res.message || 'Profile updated.')
    },
    onError: (err) => toast.error(err.message),
  })
}

export function useUploadProfilePhoto() {
  const qc = useQueryClient()
  const setUser = useAuthStore((s) => s.setUser)
  return useMutation({
    mutationFn: (file) => profileApi.uploadPhoto(file),
    onSuccess: (res) => {
      const user = res.data?.user
      if (user) setUser(user)
      qc.invalidateQueries({ queryKey: ['profile'] })
      toast.success(res.message || 'Photo updated.')
    },
    onError: (err) => toast.error(err.message),
  })
}

export function useVendorProfile() {
  return useQuery({
    queryKey: ['vendor'],
    queryFn: async () => {
      try {
        const res = await profileApi.getVendor()
        return res.data?.vendor || res.data || null
      } catch (err) {
        if (err.status === 404) return null
        throw err
      }
    },
  })
}

export function useSaveVendorProfile(exists) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (payload) =>
      exists ? profileApi.updateVendor(payload) : profileApi.createVendor(payload),
    onSuccess: (res) => {
      qc.invalidateQueries({ queryKey: ['vendor'] })
      toast.success(res.message || 'Business details saved.')
    },
    onError: (err) => toast.error(err.message),
  })
}

export function useAddresses() {
  return useQuery({
    queryKey: ['addresses'],
    queryFn: async () => {
      const res = await profileApi.getAddresses()
      return Array.isArray(res.data) ? res.data : res.data?.addresses || []
    },
  })
}

export function useSaveAddress() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, payload }) =>
      id ? profileApi.updateAddress(id, payload) : profileApi.createAddress(payload),
    onSuccess: (res) => {
      qc.invalidateQueries({ queryKey: ['addresses'] })
      toast.success(res.message || 'Address saved.')
    },
    onError: (err) => toast.error(err.message),
  })
}

export function useDeleteAddress() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id) => profileApi.deleteAddress(id),
    onSuccess: (res) => {
      qc.invalidateQueries({ queryKey: ['addresses'] })
      toast.success(res.message || 'Address deleted.')
    },
    onError: (err) => toast.error(err.message),
  })
}
