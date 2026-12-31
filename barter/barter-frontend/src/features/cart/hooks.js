import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { cartApi } from './api'

export function useCart() {
  return useQuery({
    queryKey: ['cart'],
    queryFn: async () => {
      const res = await cartApi.getCart()
      return res.data || { items: [], total: 0 }
    },
  })
}

export function useAddToCart() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ listingId, quantity = 1 }) => cartApi.addItem(listingId, quantity),
    onSuccess: (res) => {
      qc.invalidateQueries({ queryKey: ['cart'] })
      toast.success(res.message || 'Added to cart.')
    },
    onError: (err) => toast.error(err.message),
  })
}

export function useRemoveFromCart() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (listingId) => cartApi.removeItem(listingId),
    onSuccess: (res) => {
      qc.invalidateQueries({ queryKey: ['cart'] })
      toast.success(res.message || 'Removed from cart.')
    },
    onError: (err) => toast.error(err.message),
  })
}

export function useCheckout() {
  const qc = useQueryClient()
  const navigate = useNavigate()
  return useMutation({
    mutationFn: (addressId) => cartApi.checkout(addressId),
    onSuccess: (res) => {
      qc.invalidateQueries({ queryKey: ['cart'] })
      qc.invalidateQueries({ queryKey: ['orders'] })
      toast.success(res.message || 'Order created.')
      navigate('/account/orders')
    },
    onError: (err) => toast.error(err.message),
  })
}

export function useOrders() {
  return useQuery({
    queryKey: ['orders'],
    queryFn: async () => {
      const res = await cartApi.getOrders()
      return Array.isArray(res.data) ? res.data : []
    },
  })
}

export function useSales() {
  return useQuery({
    queryKey: ['sales'],
    queryFn: async () => {
      const res = await cartApi.getSales()
      return Array.isArray(res.data) ? res.data : []
    },
  })
}

export function usePayOrder() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id) => cartApi.payOrder(id),
    onSuccess: (res) => {
      qc.invalidateQueries({ queryKey: ['orders'] })
      toast.success(res.message || 'Payment confirmed.')
    },
    onError: (err) => toast.error(err.message),
  })
}

export function useUpdateOrderStatus() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, status }) => cartApi.updateOrderStatus(id, status),
    onSuccess: (res) => {
      qc.invalidateQueries({ queryKey: ['orders'] })
      qc.invalidateQueries({ queryKey: ['sales'] })
      toast.success(res.message || 'Order updated.')
    },
    onError: (err) => toast.error(err.message),
  })
}
