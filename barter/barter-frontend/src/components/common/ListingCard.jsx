import { Link } from 'react-router-dom'
import { Heart, MapPin, Package, Wrench } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { formatPrice, resolveImageUrl } from '@/lib/format'
import { SELLING_MODE_LABELS } from '@/lib/constants'

export function ListingCard({ listing, onToggleWishlist, isWishlisted = false }) {
  const imageUrl = resolveImageUrl(
    listing.primary_image || listing.images?.[0]?.image_url || listing.image_url,
  )
  const location = [listing.city, listing.state].filter(Boolean).join(', ')
  const modeLabel = SELLING_MODE_LABELS[listing.selling_mode] || listing.selling_mode

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-xl border bg-card transition-shadow hover:shadow-md">
      <Link to={`/listings/${listing.id}`} className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={listing.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-muted-foreground">
            {listing.listing_type === 'service' ? (
              <Wrench className="h-8 w-8 opacity-40" />
            ) : (
              <Package className="h-8 w-8 opacity-40" />
            )}
          </div>
        )}
        <div className="absolute left-2.5 top-2.5 flex gap-1.5">
          <Badge variant="secondary" className="bg-background/90 text-[11px] backdrop-blur-sm">
            {listing.listing_type === 'service' ? 'Service' : 'Product'}
          </Badge>
          {modeLabel ? (
            <Badge className="text-[11px]">{modeLabel}</Badge>
          ) : null}
        </div>
      </Link>

      {onToggleWishlist ? (
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault()
            onToggleWishlist(listing.id)
          }}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
          className="absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-background/90 text-muted-foreground shadow-sm backdrop-blur-sm transition hover:text-red-500"
        >
          <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-red-500 text-red-500' : ''}`} />
        </button>
      ) : null}

      <div className="flex flex-1 flex-col p-3.5">
        <Link to={`/listings/${listing.id}`} className="line-clamp-1 font-medium text-foreground hover:text-primary">
          {listing.title}
        </Link>
        <p className="mt-1 text-base font-semibold text-primary">
          {formatPrice(listing.price, listing.currency)}
        </p>
        {location ? (
          <p className="mt-auto flex items-center gap-1 pt-2 text-xs text-muted-foreground">
            <MapPin className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">{location}</span>
          </p>
        ) : null}
      </div>
    </div>
  )
}
