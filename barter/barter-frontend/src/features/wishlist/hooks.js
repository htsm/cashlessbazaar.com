import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { wishlistApi } from './api'
import { useAuthStore } from '@/store/auth-store'

export function useWishlist() {
  const user = useAuthStore((s) => s.user)
  return useQuery({
    queryKey: ['wishlist'],
    enabled: Boolean(user),
    queryFn: async () => {
      const res = await wishlistApi.getAll()
      return Array.isArray(res.data) ? res.data : []
    },
  })
}

export function useToggleWishlist() {
  const qc = useQueryClient()
  const user = useAuthStore((s) => s.user)

  return useMutation({
    mutationFn: ({ listingId, isWishlisted }) => {
      if (!user) {
        return Promise.reject(new Error('Please sign in to save listings.'))
      }
      return isWishlisted ? wishlistApi.remove(listingId) : wishlistApi.add(listingId)
    },
    onSuccess: (res, vars) => {
      qc.invalidateQueries({ queryKey: ['wishlist'] })
      toast.success(
        res.message || (vars.isWishlisted ? 'Removed from wishlist.' : 'Saved to wishlist.'),
      )
    },
    onError: (err) => toast.error(err.message),
  })
}
