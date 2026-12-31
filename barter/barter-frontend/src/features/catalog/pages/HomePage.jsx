import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { apiClient } from '@/api/client'
import { useCatalog } from '@/features/catalog/hooks'
import { useToggleWishlist, useWishlist } from '@/features/wishlist/hooks'
import { ListingCard } from '@/components/common/ListingCard'
import { EmptyState, ErrorState, LoadingState } from '@/components/common/StateViews'

const HERO_SLIDES = [
  {
    image: '/assets/images/item-01.png',
    alt: 'Curated pre-owned camera, headphones, wristwatch, and smartphone ready to buy, swap, or bid',
    badge: 'Verified Buy & Sell',
    badgeClass: 'bg-brand-primary-dark text-on-brand',
    title: 'Pre-owned tech & everyday gear',
  },
  {
    image: '/assets/images/item-02.png',
    alt: 'Direct item-for-item exchange of camera and bicycle gear without cash',
    badge: 'Direct Barter',
    badgeClass: 'bg-brand-exchange text-on-brand',
    title: 'Swap items directly, zero cash needed',
  },
  {
    image: '/assets/images/item-03.png',
    alt: 'Curated vintage watch, acoustic guitar, and espresso machine in live timed auctions',
    badge: 'Live Auctions',
    badgeClass: 'bg-brand-secondary text-on-brand',
    title: 'Transparent local timed bidding',
  },
]

export function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [activeSlide, setActiveSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const { data: categoriesData = [] } = useQuery({
    queryKey: ['categories', 'all'],
    queryFn: async () => {
      const res = await apiClient.get('/categories')
      const payload = res.data?.data ?? res.data
      if (Array.isArray(payload)) return payload
      return payload?.categories || payload?.items || []
    },
    staleTime: 5 * 60 * 1000,
  })

  const categories = useMemo(() => {
    const mapped = categoriesData.slice(0, 7).map((cat) => ({
      key: String(cat.id),
      label: cat.title || cat.name,
    }))
    return [{ key: 'all', label: 'All Items' }, ...mapped]
  }, [categoriesData])

  const catalogParams = useMemo(() => {
    const params = { page: 1, limit: 8 }
    if (selectedCategory !== 'all') {
      params.category_id = selectedCategory
    }
    return params
  }, [selectedCategory])

  const {
    data: catalogData,
    isLoading: isListingsLoading,
    isError: isListingsError,
    error: listingsError,
    refetch: refetchListings,
  } = useCatalog(catalogParams)

  const listings = catalogData?.items || []
  const totalListings = catalogData?.pagination?.total ?? listings.length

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
      {/* 2. Modern Two-Column Hero Banner */}
      <section className="bg-surface-subtle border-b border-outline-subtle">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg py-gutter-xl lg:py-section">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-6 flex flex-col gap-gutter-md">
              <div className="inline-flex items-center gap-gutter-xs self-start bg-primary-soft text-brand-primary-dark px-gutter-sm py-gutter-xs rounded-full border border-outline-subtle">
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  verified_user
                </span>
                <span className="font-label text-label-md">Trusted Local Marketplace</span>
              </div>

              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
                Sell Used Items, Swap Goods Directly, or Bid in Live Auctions
              </h1>

              <p className="font-body text-body-lg text-on-surface-muted max-w-prose text-pretty">
                CashlessBazar brings fixed-price pre-owned sales, cashless item-for-item bartering,
                and transparent local auctions together in one calm, verified community.
              </p>

              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                <Link
                  to="/sell"
                  className="inline-flex items-center justify-center gap-gutter-sm bg-brand-primary-dark hover:bg-brand-primary text-on-brand px-gutter-lg py-gutter-sm rounded-[8px] font-label text-label-lg transition-colors"
                >
                  Post an Item
                </Link>
                <Link
                  to="/auctions"
                  className="inline-flex items-center justify-center gap-gutter-sm bg-surface border border-brand-secondary text-brand-secondary hover:bg-secondary-soft px-gutter-lg py-gutter-sm rounded-[8px] font-label text-label-lg transition-colors"
                >
                  Browse Live Auctions
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-gutter-lg pt-gutter-md border-t border-outline-subtle">
                <div className="flex items-center gap-gutter-xs text-on-surface-muted">
                  <span className="material-symbols-outlined text-title-md text-brand-primary-dark" aria-hidden="true">
                    verified
                  </span>
                  <span className="font-label text-label-md text-on-surface">Verified Sellers</span>
                </div>
                <div className="flex items-center gap-gutter-xs text-on-surface-muted">
                  <span className="material-symbols-outlined text-title-md text-brand-exchange" aria-hidden="true">
                    swap_horiz
                  </span>
                  <span className="font-label text-label-md text-on-surface">Direct Barter</span>
                </div>
                <div className="flex items-center gap-gutter-xs text-on-surface-muted">
                  <span className="material-symbols-outlined text-title-md text-brand-secondary" aria-hidden="true">
                    gavel
                  </span>
                  <span className="font-label text-label-md text-on-surface">Live Auctions</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-surface border border-outline-subtle rounded-lg p-gutter-sm shadow-sm flex flex-col gap-gutter-sm">
                <div
                  className="cb-hero-swiper relative h-56 sm:h-64 rounded-md overflow-hidden bg-surface-muted group"
                  role="region"
                  aria-roledescription="carousel"
                  aria-label="Featured marketplace highlights"
                >
                  {HERO_SLIDES.map((slide, idx) => {
                    const isActive = idx === activeSlide
                    return (
                      <div
                        key={slide.badge}
                        className={`cb-hero-slide absolute inset-0 ${
                          isActive ? 'is-active opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                        }`}
                        aria-hidden={!isActive}
                      >
                        <img
                          src={slide.image}
                          alt={slide.alt}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-neutral/85 via-brand-neutral/35 to-transparent p-gutter-md pt-gutter-xl">
                          <span
                            className={`inline-block font-label text-label-sm px-gutter-sm py-0.5 rounded-full mb-1 ${slide.badgeClass}`}
                          >
                            {slide.badge}
                          </span>
                          <p className="font-title text-title-md text-on-brand">{slide.title}</p>
                        </div>
                      </div>
                    )
                  })}

                  <button
                    type="button"
                    onClick={() =>
                      setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                    }
                    aria-label="Previous highlight"
                    className="absolute left-2.5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-surface/90 text-on-surface hover:bg-surface shadow-sm flex items-center justify-center transition-colors"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      chevron_left
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
                    aria-label="Next highlight"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-surface/90 text-on-surface hover:bg-surface shadow-sm flex items-center justify-center transition-colors"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      chevron_right
                    </span>
                  </button>

                  <div className="absolute bottom-3.5 right-3.5 z-20 flex items-center gap-1.5">
                    {HERO_SLIDES.map((slide, idx) => (
                      <button
                        key={slide.badge}
                        type="button"
                        aria-label={`Slide ${idx + 1}`}
                        onClick={() => setActiveSlide(idx)}
                        className={`h-2 rounded-full transition-all ${
                          idx === activeSlide ? 'w-5 bg-surface' : 'w-2 bg-surface/55 hover:bg-surface/80'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-gutter-sm">
                  <Link
                    to="/exchange"
                    className="bg-exchange-soft rounded-[8px] p-gutter-sm flex items-center gap-gutter-sm hover:opacity-90 transition-opacity"
                  >
                    <span className="material-symbols-outlined text-title-lg text-brand-exchange shrink-0" aria-hidden="true">
                      swap_horiz
                    </span>
                    <div>
                      <span className="block font-label text-label-md text-brand-exchange">Item-for-Item Swap</span>
                      <span className="block font-label text-label-sm text-on-surface-muted">Trade without cash</span>
                    </div>
                  </Link>
                  <Link
                    to="/auctions"
                    className="bg-secondary-soft rounded-[8px] p-gutter-sm flex items-center gap-gutter-sm hover:opacity-90 transition-opacity"
                  >
                    <span className="material-symbols-outlined text-title-lg text-brand-secondary shrink-0" aria-hidden="true">
                      gavel
                    </span>
                    <div>
                      <span className="block font-label text-label-md text-brand-secondary">Timed Live Bids</span>
                      <span className="block font-label text-label-sm text-on-surface-muted">Transparent &amp; local</span>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Categories Strip (Exact Static Stitch HTML Theme) */}
      <section aria-labelledby="categories-heading" className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg pt-section pb-gutter-lg">
        <div className="flex items-baseline justify-between gap-gutter-md mb-gutter-lg">
          <h2 id="categories-heading" className="font-headline text-headline-md text-on-surface">
            Browse by Category
          </h2>
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className="font-label text-label-md text-brand-secondary hover:underline"
          >
            View All
          </button>
        </div>

        <div className="flex items-stretch gap-2 overflow-x-auto cb-no-scrollbar lg:grid lg:grid-cols-8 lg:gap-gutter-sm lg:overflow-visible">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.key
            return (
              <button
                key={cat.key}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedCategory(cat.key)}
                className={`category-card shrink-0 min-w-[84px] sm:min-w-[96px] lg:min-w-0 h-full rounded-md p-2 sm:p-gutter-md flex flex-col items-center justify-center text-center gap-1.5 sm:gap-gutter-sm border transition-colors ${
                  isSelected
                    ? 'bg-brand-primary-dark text-on-brand border-brand-primary-dark shadow-sm'
                    : 'bg-surface text-on-surface border-outline-subtle hover:border-brand-secondary hover:bg-secondary-soft'
                }`}
              >
                <span className="category-label font-label text-label-sm sm:text-label-md leading-tight">
                  {cat.label}
                </span>
              </button>
            )
          })}
        </div>
      </section>

      {/* 4. Fresh Marketplace Listings (Exact Static Stitch HTML Theme) */}
      <section id="listings" aria-labelledby="listings-heading" className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg py-gutter-xl">
        <div className="flex flex-wrap items-baseline justify-between gap-gutter-md mb-gutter-lg">
          <div>
            <h2 id="listings-heading" className="font-headline text-headline-lg text-on-surface">
              Fresh Marketplace Listings
            </h2>
            <p className="font-body text-body-md text-on-surface-muted">
              Showing {listings.length}
              {totalListings > listings.length ? ` of ${totalListings}` : ''} verified items across Buy &amp; Sell, Exchange, and Auctions
            </p>
          </div>
          <Link
            to="/listings"
            className="font-label text-label-md text-brand-secondary hover:underline"
          >
            Browse All Live Listings
          </Link>
        </div>

        {isListingsLoading ? (
          <LoadingState label="Loading marketplace listings..." />
        ) : isListingsError ? (
          <ErrorState
            message={listingsError?.message || 'Could not load marketplace listings.'}
            onRetry={refetchListings}
          />
        ) : listings.length === 0 ? (
          <EmptyState
            title="No matching listings found"
            description="Try switching back to all categories or check back later for new items."
            action={
              selectedCategory !== 'all' ? (
                <button
                  type="button"
                  onClick={() => setSelectedCategory('all')}
                  className="inline-flex items-center justify-center bg-brand-secondary text-on-brand px-gutter-md py-gutter-sm rounded-[8px] font-label text-label-lg"
                >
                  Reset Filters
                </button>
              ) : null
            }
          />
        ) : (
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
        )}
      </section>

      {/* 5. How It Works (3 Steps) */}
      <section aria-labelledby="how-it-works-heading" className="bg-surface-subtle border-t border-b border-outline-subtle">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg py-section">
          <div className="max-w-2xl mx-auto text-center mb-gutter-xl">
            <div className="inline-flex items-center gap-gutter-xs bg-primary-soft text-brand-primary-dark px-gutter-md py-gutter-xs rounded-full mb-gutter-sm">
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">auto_awesome</span>
              <span className="font-label text-label-md">Simple &amp; Transparent</span>
            </div>
            <h2 id="how-it-works-heading" className="font-headline text-headline-lg text-on-surface mb-gutter-xs">
              How CashlessBazar Works
            </h2>
            <p className="font-body text-body-lg text-on-surface-muted">
              Three straightforward steps to turn pre-owned items into cash, direct swaps, or winning bids.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            <article className="h-full bg-surface border border-outline-subtle border-t-4 border-t-brand-primary-dark rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md shadow-sm hover:shadow-md">
              <div className="flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <div className="w-12 h-12 rounded-lg bg-primary-soft text-brand-primary-dark flex items-center justify-center">
                    <span className="material-symbols-outlined text-headline-md" aria-hidden="true">add_a_photo</span>
                  </div>
                  <span className="font-mono text-mono-md text-brand-primary-dark bg-primary-soft px-gutter-sm py-gutter-xs rounded-full">
                    STEP 01
                  </span>
                </div>
                <div>
                  <h3 className="font-title text-title-lg text-on-surface mb-gutter-xs">List Your Item</h3>
                  <p className="font-body text-body-md text-on-surface-muted">
                    Snap clear photos, note your neighborhood, and choose whether to sell at a fixed price, barter, or open an auction.
                  </p>
                </div>
              </div>
              <div className="pt-gutter-sm border-t border-outline-subtle flex items-center gap-gutter-xs text-brand-primary-dark">
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">check_circle</span>
                <span className="font-label text-label-md">Post in under 60 seconds</span>
              </div>
            </article>

            <article className="h-full bg-surface border border-outline-subtle border-t-4 border-t-brand-exchange rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md shadow-sm hover:shadow-md">
              <div className="flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <div className="w-12 h-12 rounded-lg bg-exchange-soft text-brand-exchange flex items-center justify-center">
                    <span className="material-symbols-outlined text-headline-md" aria-hidden="true">swap_horiz</span>
                  </div>
                  <span className="font-mono text-mono-md text-brand-exchange bg-exchange-soft px-gutter-sm py-gutter-xs rounded-full">
                    STEP 02
                  </span>
                </div>
                <div>
                  <h3 className="font-title text-title-lg text-on-surface mb-gutter-xs">Sell, Swap or Bid</h3>
                  <p className="font-body text-body-md text-on-surface-muted">
                    Accept direct cash offers, review item-for-item exchange proposals, or watch live auction bids climb in real time.
                  </p>
                </div>
              </div>
              <div className="pt-gutter-sm border-t border-outline-subtle flex items-center gap-gutter-xs text-brand-exchange">
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">check_circle</span>
                <span className="font-label text-label-md">Zero fees on direct swaps</span>
              </div>
            </article>

            <article className="h-full bg-surface border border-outline-subtle border-t-4 border-t-brand-secondary rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md shadow-sm hover:shadow-md">
              <div className="flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <div className="w-12 h-12 rounded-lg bg-secondary-soft text-brand-secondary flex items-center justify-center">
                    <span className="material-symbols-outlined text-headline-md" aria-hidden="true">verified_user</span>
                  </div>
                  <span className="font-mono text-mono-md text-brand-secondary bg-secondary-soft px-gutter-sm py-gutter-xs rounded-full">
                    STEP 03
                  </span>
                </div>
                <div>
                  <h3 className="font-title text-title-lg text-on-surface mb-gutter-xs">Deal Safely</h3>
                  <p className="font-body text-body-md text-on-surface-muted">
                    Inspect items in public meetup spots, verify profiles before swapping, and follow transparent auction rules.
                  </p>
                </div>
              </div>
              <div className="pt-gutter-sm border-t border-outline-subtle flex items-center gap-gutter-xs text-brand-secondary">
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">check_circle</span>
                <span className="font-label text-label-md">Verified local meetups</span>
              </div>
            </article>
          </div>

          <div className="mt-gutter-xl bg-surface border border-outline-subtle rounded-lg p-gutter-md sm:p-gutter-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md shadow-sm">
            <div className="flex items-center gap-gutter-md">
              <div className="w-10 h-10 rounded-full bg-primary-soft text-brand-primary-dark flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-md sm:text-title-lg" aria-hidden="true">storefront</span>
              </div>
              <div>
                <p className="font-title text-title-md text-on-surface">
                  Ready to clear your shelf or find your next upgrade?
                </p>
                <p className="font-body text-body-md text-on-surface-muted">
                  List an item for sale, propose a swap, or start a live auction today.
                </p>
              </div>
            </div>
            <Link
              to="/sell"
              className="shrink-0 inline-flex items-center justify-center gap-gutter-xs bg-brand-primary-dark hover:bg-brand-primary text-on-brand px-gutter-lg py-gutter-sm rounded-[8px] font-label text-label-lg transition-colors"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">add</span>
              <span>Post Your First Item</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
