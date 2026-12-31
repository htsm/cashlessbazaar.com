import { useSearchParams } from 'react-router-dom'
import { Search } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { ListingCard } from '@/components/common/ListingCard'
import { Pagination } from '@/components/common/Pagination'
import { EmptyState, ErrorState, LoadingState } from '@/components/common/StateViews'
import { useCategories } from '@/features/listings/hooks'
import { useToggleWishlist, useWishlist } from '@/features/wishlist/hooks'
import { useCatalog } from '../hooks'

export function ListingsPage() {
  const [searchParams, setSearchParams] = useSearchParams()

  const q = searchParams.get('q') || ''
  const type = searchParams.get('type') || ''
  const category_id = searchParams.get('category_id') || ''
  const sort = searchParams.get('sort') || 'newest'
  const page = Number(searchParams.get('page') || 1)

  const params = {
    page,
    limit: 12,
    ...(q ? { q } : {}),
    ...(type ? { type } : {}),
    ...(category_id ? { category_id } : {}),
    ...(sort ? { sort } : {}),
  }

  const catalogQuery = useCatalog(params)
  const categoriesQuery = useCategories()
  const wishlistQuery = useWishlist()
  const toggleWishlist = useToggleWishlist()

  const wishlistIds = new Set((wishlistQuery.data || []).map((w) => w.listing_id))

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams)
    if (value) next.set(key, value)
    else next.delete(key)
    if (key !== 'page') next.set('page', '1')
    setSearchParams(next)
  }

  const clearFilters = () => setSearchParams({})

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Browse Listings</h1>
        <p className="text-sm text-muted-foreground">
          Search and filter approved products and services.
        </p>
      </div>

      <div className="grid gap-3 rounded-xl border bg-card p-4 sm:grid-cols-2 lg:grid-cols-5">
        <div className="relative lg:col-span-2">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={q}
            onChange={(e) => updateParam('q', e.target.value)}
            placeholder="Search by keyword..."
            className="pl-9"
          />
        </div>
        <select
          value={type}
          onChange={(e) => updateParam('type', e.target.value)}
          className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs"
        >
          <option value="">All types</option>
          <option value="product">Products</option>
          <option value="service">Services</option>
        </select>
        <select
          value={category_id}
          onChange={(e) => updateParam('category_id', e.target.value)}
          className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs"
        >
          <option value="">All categories</option>
          {(categoriesQuery.data || []).map((c) => (
            <option key={c.id} value={c.id}>
              {c.title}
            </option>
          ))}
        </select>
        <select
          value={sort}
          onChange={(e) => updateParam('sort', e.target.value)}
          className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs"
        >
          <option value="newest">Newest first</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
        </select>
      </div>

      {catalogQuery.isLoading ? (
        <LoadingState label="Searching listings..." />
      ) : catalogQuery.isError ? (
        <ErrorState message={catalogQuery.error.message} onRetry={catalogQuery.refetch} />
      ) : catalogQuery.data?.items?.length === 0 ? (
        <EmptyState
          title="No matching listings"
          description="Try clearing your filters or searching with different words."
          action={<Button variant="outline" onClick={clearFilters}>Clear filters</Button>}
        />
      ) : (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {catalogQuery.data.items.map((item) => (
              <ListingCard
                key={item.id}
                listing={item}
                isWishlisted={wishlistIds.has(item.id)}
                onToggleWishlist={(listingId) =>
                  toggleWishlist.mutate({
                    listingId,
                    isWishlisted: wishlistIds.has(listingId),
                  })
                }
              />
            ))}
          </div>
          <Pagination
            page={catalogQuery.data.pagination?.page || page}
            totalPages={catalogQuery.data.pagination?.totalPages || 1}
            onPageChange={(nextPage) => updateParam('page', String(nextPage))}
          />
        </>
      )}
    </div>
  )
}
