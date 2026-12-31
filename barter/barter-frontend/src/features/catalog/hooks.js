import { useQuery } from '@tanstack/react-query'
import { catalogApi } from './api'

export function useCatalog(params = {}) {
  return useQuery({
    queryKey: ['catalog', params],
    queryFn: async () => {
      const res = await catalogApi.list(params)
      const data = res.data
      if (Array.isArray(data)) {
        return { items: data, pagination: { page: 1, totalPages: 1, total: data.length } }
      }
      return {
        items: data?.items || data?.listings || [],
        pagination: data?.pagination || {
          page: Number(data?.page || 1),
          totalPages: Number(data?.totalPages || data?.total_pages || 1),
          total: Number(data?.total || 0),
        },
      }
    },
  })
}

export function useCatalogItem(id) {
  return useQuery({
    queryKey: ['catalog-item', id],
    enabled: Boolean(id),
    queryFn: async () => {
      const res = await catalogApi.getById(id)
      return res.data?.listing || res.data
    },
  })
}
