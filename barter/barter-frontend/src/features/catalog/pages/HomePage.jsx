import { Link } from 'react-router-dom'
import { ArrowRight, Package, Wrench } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ListingCard } from '@/components/common/ListingCard'
import { EmptyState, ErrorState, LoadingState } from '@/components/common/StateViews'
import { useCategories } from '@/features/listings/hooks'
import { useToggleWishlist, useWishlist } from '@/features/wishlist/hooks'
import { useCatalog } from '../hooks'

export function HomePage() {
  const categoriesQuery = useCategories()
  const catalogQuery = useCatalog({ page: 1, limit: 8 })
  const wishlistQuery = useWishlist()
  const toggleWishlist = useToggleWishlist()

  const topCategories = (categoriesQuery.data || [])
    .filter((c) => !c.parent_id)
    .slice(0, 8)
  const wishlistIds = new Set((wishlistQuery.data || []).map((w) => w.listing_id))

  return (
    <div className="space-y-10">
      <section className="rounded-2xl bg-gradient-to-br from-primary/10 via-secondary to-background px-6 py-12 text-center sm:px-10 sm:py-16">
        <h1 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
          Buy, sell, or barter products and services
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-sm text-muted-foreground sm:text-base">
          Discover approved listings from people and businesses near you.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link to="/listings">
            <Button size="lg" className="gap-2">
              Browse listings <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
          <Link to="/sell">
            <Button size="lg" variant="outline">
              Post a listing
            </Button>
          </Link>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold tracking-tight">Categories</h2>
          <Link to="/listings" className="text-sm font-medium text-primary hover:underline">
            View all
          </Link>
        </div>
        {categoriesQuery.isLoading ? (
          <LoadingState label="Loading categories..." />
        ) : categoriesQuery.isError ? (
          <ErrorState message={categoriesQuery.error.message} onRetry={categoriesQuery.refetch} />
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {topCategories.map((cat) => (
              <Link
                key={cat.id}
                to={`/listings?category_id=${cat.id}`}
                className="flex items-center gap-3 rounded-xl border bg-card p-3.5 transition hover:border-primary/40 hover:shadow-sm"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  {cat.category_type === 'service' ? (
                    <Wrench className="h-4 w-4" />
                  ) : (
                    <Package className="h-4 w-4" />
                  )}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{cat.title}</p>
                  <p className="text-[11px] capitalize text-muted-foreground">
                    {cat.category_type}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold tracking-tight">Latest listings</h2>
          <Link to="/listings" className="text-sm font-medium text-primary hover:underline">
            See more
          </Link>
        </div>
        {catalogQuery.isLoading ? (
          <LoadingState label="Loading listings..." />
        ) : catalogQuery.isError ? (
          <ErrorState message={catalogQuery.error.message} onRetry={catalogQuery.refetch} />
        ) : catalogQuery.data?.items?.length === 0 ? (
          <EmptyState
            title="No approved listings yet"
            description="Check back soon or post your own listing."
            action={
              <Link to="/sell">
                <Button>Post a listing</Button>
              </Link>
            }
          />
        ) : (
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
        )}
      </section>
    </div>
  )
}
