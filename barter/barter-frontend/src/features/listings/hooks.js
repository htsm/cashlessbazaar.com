import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { listingsApi } from './api'

export function useCategories() {
  return useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
      const res = await listingsApi.getCategories()
      return Array.isArray(res.data) ? res.data : res.data?.categories || []
    },
    staleTime: 10 * 60 * 1000,
  })
}

export function useMyListings(params = {}) {
  return useQuery({
    queryKey: ['my-listings', params],
    queryFn: async () => {
      const res = await listingsApi.getMine(params)
      return Array.isArray(res.data) ? res.data : res.data?.listings || []
    },
  })
}

export function useListing(id) {
  return useQuery({
    queryKey: ['listing', id],
    enabled: Boolean(id),
    queryFn: async () => {
      const res = await listingsApi.getById(id)
      return res.data?.listing || res.data
    },
  })
}

export function useCreateListing() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ payload, files }) => listingsApi.create(payload, files),
    onSuccess: (res) => {
      qc.invalidateQueries({ queryKey: ['my-listings'] })
      toast.success(res.message || 'Listing created as draft.')
    },
    onError: (err) => toast.error(err.message),
  })
}

export function useUpdateListing() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, payload }) => listingsApi.update(id, payload),
    onSuccess: (res, vars) => {
      qc.invalidateQueries({ queryKey: ['my-listings'] })
      qc.invalidateQueries({ queryKey: ['listing', String(vars.id)] })
      toast.success(res.message || 'Listing updated.')
    },
    onError: (err) => toast.error(err.message),
  })
}

export function useDeleteListing() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id) => listingsApi.remove(id),
    onSuccess: (res) => {
      qc.invalidateQueries({ queryKey: ['my-listings'] })
      toast.success(res.message || 'Listing deleted.')
    },
    onError: (err) => toast.error(err.message),
  })
}

export function useSubmitListing() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id) => listingsApi.submit(id),
    onSuccess: (res, id) => {
      qc.invalidateQueries({ queryKey: ['my-listings'] })
      qc.invalidateQueries({ queryKey: ['listing', String(id)] })
      toast.success(res.message || 'Listing submitted for approval.')
    },
    onError: (err) => toast.error(err.message),
  })
}

export function useUploadListingImages(id) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (files) => listingsApi.uploadImages(id, files),
    onSuccess: (res) => {
      qc.invalidateQueries({ queryKey: ['listing', String(id)] })
      qc.invalidateQueries({ queryKey: ['my-listings'] })
      toast.success(res.message || 'Images uploaded.')
    },
    onError: (err) => toast.error(err.message),
  })
}

export function useDeleteListingImage(id) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (imageId) => listingsApi.deleteImage(id, imageId),
    onSuccess: (res) => {
      qc.invalidateQueries({ queryKey: ['listing', String(id)] })
      toast.success(res.message || 'Image removed.')
    },
    onError: (err) => toast.error(err.message),
  })
}

export function useSetPrimaryListingImage(id) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (imageId) => listingsApi.setPrimaryImage(id, imageId),
    onSuccess: (res) => {
      qc.invalidateQueries({ queryKey: ['listing', String(id)] })
      toast.success(res.message || 'Primary image updated.')
    },
    onError: (err) => toast.error(err.message),
  })
}
