import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ListingCard } from '@/components/common/ListingCard'
import { EmptyState, ErrorState, LoadingState } from '@/components/common/StateViews'
import { useToggleWishlist, useWishlist } from '../hooks'

export function WishlistPage() {
  const { data: items = [], isLoading, isError, error, refetch } = useWishlist()
  const toggleWishlist = useToggleWishlist()

  if (isLoading) return <LoadingState label="Loading wishlist..." />
  if (isError) return <ErrorState message={error.message} onRetry={refetch} />

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Wishlist</h1>
        <p className="text-sm text-muted-foreground">Listings you have saved for later.</p>
      </div>

      {items.length === 0 ? (
        <EmptyState
          icon={Heart}
          title="Your wishlist is empty"
          description="Save products or services you like while browsing."
          action={
            <Link to="/listings">
              <Button>Browse listings</Button>
            </Link>
          }
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <ListingCard
              key={item.listing_id}
              listing={{ ...item, id: item.listing_id }}
              isWishlisted
              onToggleWishlist={(listingId) =>
                toggleWishlist.mutate({ listingId, isWishlisted: true })
              }
            />
          ))}
        </div>
      )}
    </div>
  )
}
