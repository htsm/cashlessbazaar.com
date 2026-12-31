import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { apiClient } from '@/api/client'
import { useCatalog } from '@/features/catalog/hooks'
import { useToggleWishlist, useWishlist } from '@/features/wishlist/hooks'
import { ListingCard } from '@/components/common/ListingCard'
import { Pagination } from '@/components/common/Pagination'
import { EmptyState, ErrorState, LoadingState } from '@/components/common/StateViews'

const MODE_OPTIONS = [
  { key: 'all', label: 'All Modes' },
  { key: 'buy_only', label: 'Buy & Sell' },
  { key: 'buy_exchange', label: 'Exchange' },
  { key: 'auction', label: 'Live Auctions' },
]

export function ListingsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [page, setPage] = useState(Number(searchParams.get('page')) || 1)
  const [mode, setMode] = useState(searchParams.get('mode') || 'all')
  const [categoryId, setCategoryId] = useState(searchParams.get('category_id') || 'all')
  const [searchInput, setSearchInput] = useState(searchParams.get('q') || '')
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '')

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
    const p = { page, limit: 12 }
    if (mode !== 'all') p.selling_mode = mode
    if (categoryId !== 'all') p.category_id = categoryId
    if (searchQuery.trim()) p.q = searchQuery.trim()
    return p
  }, [page, mode, categoryId, searchQuery])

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

  const updateUrlParams = (next) => {
    const nextParams = new URLSearchParams()
    if (next.q) nextParams.set('q', next.q)
    if (next.mode && next.mode !== 'all') nextParams.set('mode', next.mode)
    if (next.categoryId && next.categoryId !== 'all') nextParams.set('category_id', next.categoryId)
    if (next.page && next.page > 1) nextParams.set('page', String(next.page))
    setSearchParams(nextParams, { replace: true })
  }

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    setPage(1)
    setSearchQuery(searchInput)
    updateUrlParams({ q: searchInput, mode, categoryId, page: 1 })
  }

  const handleReset = () => {
    setSearchInput('')
    setSearchQuery('')
    setMode('all')
    setCategoryId('all')
    setPage(1)
    setSearchParams({}, { replace: true })
  }

  return (
    <div>
      <section className="bg-surface-subtle border-b border-outline-subtle">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg py-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div>
              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface">
                All Marketplace Listings
              </h1>
              <p className="font-body text-body-lg text-on-surface-muted mt-1">
                Browse live Buy &amp; Sell items, direct barter exchanges, and timed auctions.
              </p>
            </div>
            <form onSubmit={handleSearchSubmit} className="flex items-center gap-gutter-xs w-full md:w-auto">
              <input
                type="search"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search listings..."
                className="w-full md:w-72 h-10 rounded-[8px] border border-outline-subtle bg-surface px-gutter-md font-body text-body-md text-on-surface placeholder:text-on-surface-muted focus:outline-none focus:border-brand-primary"
              />
              <button
                type="submit"
                className="h-10 px-gutter-md rounded-[8px] bg-brand-primary-dark hover:bg-brand-primary text-on-brand font-label text-label-lg transition-colors"
              >
                Search
              </button>
            </form>
          </div>

          <div className="mt-gutter-lg flex flex-wrap items-center gap-gutter-sm">
            {MODE_OPTIONS.map((opt) => (
              <button
                key={opt.key}
                type="button"
                onClick={() => {
                  setMode(opt.key)
                  setPage(1)
                  updateUrlParams({ q: searchQuery, mode: opt.key, categoryId, page: 1 })
                }}
                className={`px-gutter-md py-gutter-xs rounded-full font-label text-label-md border transition-colors ${
                  mode === opt.key
                    ? 'bg-brand-primary-dark text-on-brand border-brand-primary-dark'
                    : 'bg-surface text-on-surface border-outline-subtle hover:border-brand-secondary'
                }`}
              >
                {opt.label}
              </button>
            ))}

            <select
              aria-label="Filter by category"
              value={categoryId}
              onChange={(e) => {
                setCategoryId(e.target.value)
                setPage(1)
                updateUrlParams({ q: searchQuery, mode, categoryId: e.target.value, page: 1 })
              }}
              className="h-9 rounded-full border border-outline-subtle bg-surface px-gutter-md font-label text-label-md text-on-surface focus:outline-none focus:border-brand-primary"
            >
              <option value="all">All Categories</option>
              {categories.map((cat) => (
                <option key={cat.id} value={String(cat.id)}>
                  {cat.title || cat.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg py-gutter-xl">
        <div className="flex items-center justify-between gap-gutter-md mb-gutter-lg">
          <p className="font-body text-body-md text-on-surface-muted">
            Showing {listings.length}
            {pagination.total > listings.length ? ` of ${pagination.total}` : ''} listings
          </p>
        </div>

        {isLoading ? (
          <LoadingState label="Loading marketplace listings..." />
        ) : isError ? (
          <ErrorState message={error?.message || 'Could not load listings.'} onRetry={refetch} />
        ) : listings.length === 0 ? (
          <EmptyState
            title="No matching listings found"
            description="Try adjusting your search or clearing the active filters."
            action={
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center justify-center bg-brand-secondary text-on-brand px-gutter-md py-gutter-sm rounded-[8px] font-label text-label-lg"
              >
                Reset Filters
              </button>
            }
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
                onPageChange={(nextPage) => {
                  setPage(nextPage)
                  updateUrlParams({ q: searchQuery, mode, categoryId, page: nextPage })
                }}
              />
            </div>
          </>
        )}
      </section>
    </div>
  )
}
