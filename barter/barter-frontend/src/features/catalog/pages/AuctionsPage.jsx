import { useMemo, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { apiClient } from '@/api/client'
import { useCatalog } from '@/features/catalog/hooks'
import { useToggleWishlist, useWishlist } from '@/features/wishlist/hooks'
import { ListingCard } from '@/components/common/ListingCard'
import { Pagination } from '@/components/common/Pagination'
import { EmptyState, ErrorState, LoadingState } from '@/components/common/StateViews'

export function AuctionsPage() {
  const [page, setPage] = useState(1)
  const [categoryId, setCategoryId] = useState('all')
  const [searchInput, setSearchInput] = useState('')
  const [searchQuery, setSearchQuery] = useState('')

  const { data: categories = [] } = useQuery({
    queryKey: ['categories', 'all'],
    queryFn: async () => {
      const res = await apiClient.get('/categories')
      const payload = res.data?.data ?? res.data
      if (Array.isArray(payload)) return payload
      return payload?.categories || payload?.items || []
    },
    staleTime: 5 * 60 * 1000,
  })

  const params = useMemo(() => {
    const p = { page, limit: 12, selling_mode: 'auction' }
    if (categoryId !== 'all') p.category_id = categoryId
    if (searchQuery.trim()) p.q = searchQuery.trim()
    return p
  }, [page, categoryId, searchQuery])

  const { data, isLoading, isError, error, refetch } = useCatalog(params)
  const listings = data?.items || []
  const pagination = data?.pagination || { page: 1, totalPages: 1, total: listings.length }

  const { data: wishlist = [] } = useWishlist()
  const toggleWishlist = useToggleWishlist()
  const wishlistedIds = useMemo(
    () => new Set(wishlist.map((item) => item.listing_id ?? item.id)),
    [wishlist],
  )

  const handleToggleWishlist = (listingId) => {
    toggleWishlist.mutate({
      listingId,
      isWishlisted: wishlistedIds.has(listingId),
    })
  }

  return (
    <div>
      <section className="bg-secondary-soft border-b border-outline-subtle">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg py-gutter-xl">
          <div className="inline-flex items-center gap-gutter-xs bg-surface text-brand-secondary px-gutter-sm py-gutter-xs rounded-full border border-outline-subtle mb-gutter-sm">
            <span className="material-symbols-outlined text-label-lg" aria-hidden="true">gavel</span>
            <span className="font-label text-label-md">Live Timed Bidding</span>
          </div>
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface">
            Live Local Auctions
          </h1>
          <p className="font-body text-body-lg text-on-surface-muted mt-1 max-w-2xl">
            Place transparent bids on curated items before the timer runs out.
          </p>

          <div className="mt-gutter-lg flex flex-wrap items-center gap-gutter-sm">
            <form
              onSubmit={(e) => {
                e.preventDefault()
                setPage(1)
                setSearchQuery(searchInput)
              }}
              className="flex items-center gap-gutter-xs"
            >
              <input
                type="search"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search auctions..."
                className="w-64 h-10 rounded-[8px] border border-outline-subtle bg-surface px-gutter-md font-body text-body-md text-on-surface focus:outline-none focus:border-brand-secondary"
              />
              <button
                type="submit"
                className="h-10 px-gutter-md rounded-[8px] bg-brand-secondary hover:opacity-90 text-on-brand font-label text-label-lg transition-opacity"
              >
                Search
              </button>
            </form>

            <button
              type="button"
              onClick={() => {
                setCategoryId('all')
                setPage(1)
              }}
              className={`px-gutter-md py-gutter-xs rounded-full font-label text-label-md border transition-colors ${
                categoryId === 'all'
                  ? 'bg-brand-secondary text-on-brand border-brand-secondary'
                  : 'bg-surface text-on-surface border-outline-subtle hover:border-brand-secondary'
              }`}
            >
              All Categories
            </button>
            {categories.slice(0, 6).map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setCategoryId(String(cat.id))
                  setPage(1)
                }}
                className={`px-gutter-md py-gutter-xs rounded-full font-label text-label-md border transition-colors ${
                  categoryId === String(cat.id)
                    ? 'bg-brand-secondary text-on-brand border-brand-secondary'
                    : 'bg-surface text-on-surface border-outline-subtle hover:border-brand-secondary'
                }`}
              >
                {cat.title || cat.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg py-gutter-xl">
        {isLoading ? (
          <LoadingState label="Loading live auctions..." />
        ) : isError ? (
          <ErrorState message={error?.message || 'Could not load auctions.'} onRetry={refetch} />
        ) : listings.length === 0 ? (
          <EmptyState
            title="No live auctions found"
            description="Try clearing your search or selecting another category."
          />
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
              {listings.map((item) => (
                <ListingCard
                  key={item.id}
                  listing={item}
                  isWishlisted={wishlistedIds.has(item.id)}
                  onToggleWishlist={handleToggleWishlist}
                />
              ))}
            </div>
            <div className="mt-gutter-xl">
              <Pagination
                page={pagination.page}
                totalPages={pagination.totalPages}
                onPageChange={setPage}
              />
            </div>
          </>
        )}
      </section>
    </div>
  )
}
