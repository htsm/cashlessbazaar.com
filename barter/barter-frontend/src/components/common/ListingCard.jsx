import { Link } from 'react-router-dom'
import { Heart, Package, Wrench } from 'lucide-react'
import { formatPrice, resolveImageUrl } from '@/lib/format'

export function ListingCard({ listing, onToggleWishlist, isWishlisted = false }) {
  const imageUrl = resolveImageUrl(
    listing.primary_image || listing.images?.[0]?.image_url || listing.image_url,
  )
  const location = [listing.city, listing.state].filter(Boolean).join(', ')
  const mode = listing.selling_mode || 'buy_only'
  const isExchange = mode === 'buy_exchange'
  const isAuction = mode === 'auction'

  return (
    <article
      data-listing-card
      className="h-full bg-surface border border-outline-subtle rounded-md overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow duration-150 ease-out"
    >
      <div>
        <div className="relative aspect-[4/3] bg-surface-muted overflow-hidden">
          <Link to={`/listings/${listing.id}`} className="block w-full h-full">
            {imageUrl ? (
              <img
                src={imageUrl}
                alt={listing.title}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-on-surface-muted">
                {listing.listing_type === 'service' ? (
                  <Wrench className="h-8 w-8 opacity-40" />
                ) : (
                  <Package className="h-8 w-8 opacity-40" />
                )}
              </div>
            )}
          </Link>

          {isExchange ? (
            <span
              role="status"
              className="absolute top-3 left-3 inline-flex items-center gap-gutter-xs bg-brand-exchange text-on-brand px-gutter-sm py-gutter-xs rounded-full font-label text-label-md"
            >
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                swap_horiz
              </span>
              <span>Exchange</span>
            </span>
          ) : isAuction ? (
            <span
              role="status"
              className="absolute top-3 left-3 inline-flex items-center gap-gutter-xs bg-brand-secondary text-on-brand px-gutter-sm py-gutter-xs rounded-full font-label text-label-md"
            >
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                gavel
              </span>
              <span>Live Auction</span>
            </span>
          ) : (
            <span
              role="status"
              className="absolute top-3 left-3 inline-flex items-center gap-gutter-xs bg-primary-soft text-brand-primary-dark px-gutter-sm py-gutter-xs rounded-full font-label text-label-md border border-outline-subtle"
            >
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                verified
              </span>
              <span>Buy &amp; Sell</span>
            </span>
          )}

          {onToggleWishlist ? (
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault()
                onToggleWishlist(listing.id)
              }}
              aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
              className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full border border-outline-subtle bg-surface/95 text-on-surface-muted shadow-sm backdrop-blur-sm transition-colors hover:text-brand-danger"
            >
              <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-brand-danger text-brand-danger' : ''}`} />
            </button>
          ) : null}
        </div>

        <div className="p-gutter-md flex flex-col gap-gutter-sm">
          {location ? (
            <div className="flex items-center gap-gutter-xs text-on-surface-muted">
              <span className="material-symbols-outlined text-label-lg text-brand-secondary" aria-hidden="true">
                location_on
              </span>
              <span className="font-body text-body-md truncate">{location}</span>
            </div>
          ) : null}

          <Link
            to={`/listings/${listing.id}`}
            className="font-title text-title-lg text-on-surface hover:text-brand-primary-dark line-clamp-2 transition-colors"
          >
            {listing.title}
          </Link>

          {isExchange ? (
            <div className="bg-exchange-soft rounded p-gutter-sm flex items-start gap-gutter-xs">
              <span className="material-symbols-outlined text-title-md text-brand-exchange shrink-0" aria-hidden="true">
                swap_horiz
              </span>
              <p className="font-body text-body-md text-brand-exchange line-clamp-2">
                <strong className="font-label">Wants in swap:</strong>{' '}
                {listing.exchange_preferences || listing.description || 'Open to fair item-for-item offers'}
              </p>
            </div>
          ) : isAuction ? (
            <div className="flex items-baseline justify-between pt-gutter-xs">
              <div>
                <span className="block font-label text-label-sm text-on-surface-muted">
                  Current Bid
                </span>
                <span className="font-title text-title-lg text-on-surface tabular-nums">
                  {formatPrice(listing.current_bid || listing.price, listing.currency)}
                </span>
              </div>
            </div>
          ) : listing.description ? (
            <p className="font-body text-body-md text-on-surface-muted line-clamp-2">
              {listing.description}
            </p>
          ) : null}
        </div>
      </div>

      {isExchange ? (
        <footer className="px-gutter-md pb-gutter-md pt-gutter-sm">
          <Link
            to={`/listings/${listing.id}`}
            className="w-full inline-flex items-center justify-center gap-gutter-xs bg-brand-primary-dark hover:bg-brand-primary text-on-brand px-gutter-md py-gutter-sm rounded-[8px] font-label text-label-lg transition-colors"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              swap_horiz
            </span>
            <span>Offer Exchange</span>
          </Link>
        </footer>
      ) : isAuction ? (
        <footer className="px-gutter-md pb-gutter-md pt-gutter-sm">
          <Link
            to={`/listings/${listing.id}`}
            className="w-full inline-flex items-center justify-center gap-gutter-xs bg-brand-primary-dark hover:bg-brand-primary text-on-brand px-gutter-md py-gutter-sm rounded-[8px] font-label text-label-lg transition-colors"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              gavel
            </span>
            <span>Place Bid</span>
          </Link>
        </footer>
      ) : (
        <footer className="px-gutter-md pb-gutter-md pt-gutter-sm border-t border-outline-subtle flex items-center justify-between gap-gutter-md">
          <div>
            <span className="block font-label text-label-sm text-on-surface-muted">Fixed Price</span>
            <span className="font-title text-title-lg text-on-surface tabular-nums">
              {formatPrice(listing.price, listing.currency)}
            </span>
          </div>
          <Link
            to={`/listings/${listing.id}`}
            className="inline-flex items-center justify-center bg-surface border border-brand-secondary text-brand-secondary hover:bg-secondary-soft px-gutter-md py-gutter-sm rounded-[8px] font-label text-label-lg transition-colors"
          >
            View Deal
          </Link>
        </footer>
      )}
    </article>
  )
}
