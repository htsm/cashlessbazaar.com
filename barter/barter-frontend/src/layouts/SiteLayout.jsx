import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { Heart, LogOut, Menu, MessageSquare, ShoppingCart, X } from 'lucide-react'
import { useAuthStore } from '@/store/auth-store'
import { useLogout } from '@/features/auth/hooks'
import { Footer } from '@/components/common/Footer'

const FULL_BLEED_PATHS = new Set([
  '/',
  '/listings',
  '/buy-sell',
  '/exchange',
  '/auctions',
  '/about-us',
  '/how-it-works',
  '/auction-swap-rules',
  '/contact-us',
  '/safety-tips',
  '/privacy-policy',
  '/terms-conditions',
  '/faqs',
  '/help-center',
])

export function SiteLayout() {
  const navigate = useNavigate()
  const location = useLocation()
  const user = useAuthStore((s) => s.user)
  const logout = useLogout()

  const [search, setSearch] = useState('')
  const [city, setCity] = useState('')
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleSearch = (e) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (search.trim()) params.set('q', search.trim())
    if (city.trim()) params.set('city', city.trim())
    const qs = params.toString()
    navigate(qs ? `/listings?${qs}` : '/listings')
    setMobileOpen(false)
  }

  const isFullBleed = FULL_BLEED_PATHS.has(location.pathname)

  const modePillClass = (active, activeBg) =>
    active
      ? `mode-pill inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full font-label text-label-md ${activeBg} text-on-brand transition-colors duration-150 ease-out shrink-0`
      : 'mode-pill inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full font-label text-label-md bg-surface-subtle border border-outline-subtle text-on-surface hover:border-brand-primary transition-colors duration-150 ease-out shrink-0'

  return (
    <div className="bg-surface text-on-surface font-body antialiased min-h-screen flex flex-col">
      {/* 1. Top Navigation Bar (Exact Stitch Layout) */}
      <header className="bg-surface lg:sticky lg:top-0 lg:z-30 lg:border-b lg:border-outline-subtle">
        <div className="lg:grid lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:items-center lg:gap-x-gutter-md lg:gap-y-gutter-sm lg:max-w-7xl lg:mx-auto lg:px-gutter-lg lg:py-gutter-sm">
          <div className="bg-surface px-3 sm:px-gutter-lg pt-2 sm:pt-gutter-sm pb-1.5 sm:pb-gutter-xs flex items-center justify-between gap-2 sm:gap-gutter-md lg:contents">
            {/* Brand Logo */}
            <Link
              to="/"
              className="lg:order-1 flex items-center shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary rounded"
            >
              <img
                src="/assets/images/logo.png"
                alt="CashlessBazar"
                className="h-7 sm:h-10 w-auto object-contain"
              />
            </Link>

            {/* Primary CTAs (Login / Account + Post Ad) */}
            <div className="lg:order-3 flex items-center gap-1.5 sm:gap-gutter-sm shrink-0">
              {user ? (
                <>
                  <Link
                    to="/account/wishlist"
                    aria-label="Saved Items"
                    title="Saved Items"
                    className="hidden sm:inline-flex items-center justify-center p-1.5 rounded-[8px] border border-outline-subtle bg-surface text-on-surface hover:border-brand-primary hover:text-brand-primary-dark transition-colors"
                  >
                    <Heart className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/cart"
                    aria-label="Cart"
                    title="Cart"
                    className="hidden sm:inline-flex items-center justify-center p-1.5 rounded-[8px] border border-outline-subtle bg-surface text-on-surface hover:border-brand-secondary hover:text-brand-secondary transition-colors"
                  >
                    <ShoppingCart className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/chat"
                    aria-label="Messages"
                    title="Messages"
                    className="hidden sm:inline-flex items-center justify-center p-1.5 rounded-[8px] border border-outline-subtle bg-surface text-on-surface hover:border-brand-exchange hover:text-brand-exchange transition-colors"
                  >
                    <MessageSquare className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/account/listings"
                    className="inline-flex items-center justify-center gap-gutter-xs bg-primary-soft text-brand-primary-dark border border-brand-primary px-2.5 sm:px-3.5 py-1.5 rounded-[8px] font-label text-label-md sm:text-label-lg transition-colors"
                  >
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                      account_circle
                    </span>
                    <span className="max-w-[110px] truncate">{user.name || user.phone || 'Account'}</span>
                  </Link>
                  <button
                    type="button"
                    aria-label="Logout"
                    title="Logout"
                    onClick={() => logout.mutate()}
                    className="hidden sm:inline-flex items-center justify-center p-1.5 rounded-[8px] border border-outline-subtle bg-surface text-on-surface-muted hover:text-brand-danger hover:border-brand-danger transition-colors"
                  >
                    <LogOut className="h-4 w-4" />
                  </button>
                </>
              ) : (
                <Link
                  to="/login"
                  className="inline-flex items-center justify-center gap-gutter-xs bg-surface hover:bg-secondary-soft text-on-surface hover:text-brand-secondary border border-outline-subtle hover:border-brand-secondary px-2.5 sm:px-3.5 py-1.5 rounded-[8px] font-label text-label-md sm:text-label-lg transition-colors"
                >
                  <span className="material-symbols-outlined text-[16px] text-brand-secondary" aria-hidden="true">
                    login
                  </span>
                  <span>Login</span>
                </Link>
              )}

              <Link
                to="/sell"
                className="inline-flex items-center justify-center gap-gutter-xs bg-brand-primary-dark hover:bg-brand-primary text-on-brand px-2.5 sm:px-3.5 py-1.5 rounded-[8px] font-label text-label-md sm:text-label-lg transition-colors"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  add
                </span>
                <span>Post Ad</span>
              </Link>

              <button
                type="button"
                onClick={() => setMobileOpen((v) => !v)}
                className="inline-flex lg:hidden h-8 w-8 items-center justify-center rounded-[8px] border border-outline-subtle text-on-surface"
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <div className="bg-surface border-b border-outline-subtle lg:border-b-0 px-3 sm:px-gutter-lg py-2 sm:py-gutter-sm flex flex-col gap-2 lg:contents">
            {/* Search Bar (Keyword + Location) */}
            <form
              role="search"
              onSubmit={handleSearch}
              className="lg:order-2 w-full min-w-0 lg:max-w-xl lg:justify-self-center flex items-stretch bg-surface-subtle border border-outline-subtle rounded-full overflow-hidden focus-within:border-brand-primary transition-colors"
            >
              <div className="flex items-center gap-gutter-sm flex-1 min-w-0 px-3 sm:px-gutter-md py-1.5 sm:py-gutter-sm">
                <span className="material-symbols-outlined text-title-md text-on-surface-muted" aria-hidden="true">
                  search
                </span>
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  aria-label="Search items"
                  placeholder="Search phones, bikes, cameras..."
                  className="w-full bg-transparent border-0 p-0 font-body text-body-md text-on-surface placeholder:text-on-surface-muted focus:outline-none focus:ring-0"
                />
              </div>
              <div className="hidden sm:flex items-center gap-gutter-xs border-l border-outline-subtle px-gutter-md py-gutter-sm">
                <span className="material-symbols-outlined text-title-md text-brand-secondary" aria-hidden="true">
                  location_on
                </span>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  aria-label="City or area"
                  placeholder="All Cities"
                  className="w-28 bg-transparent border-0 p-0 font-body text-body-md text-on-surface placeholder:text-on-surface-muted focus:outline-none focus:ring-0"
                />
              </div>
              <button
                type="submit"
                aria-label="Submit search"
                className="self-stretch inline-flex items-center justify-center bg-brand-secondary hover:bg-brand-primary-dark text-on-brand px-3 sm:px-gutter-md py-1.5 sm:py-gutter-sm font-label text-label-md sm:text-label-lg transition-colors shrink-0"
              >
                Search
              </button>
            </form>

            {/* Quick Mode Filters */}
            <nav
              aria-label="Marketplace mode filters"
              className="lg:order-4 lg:col-span-3 flex items-center gap-gutter-sm pt-gutter-xs lg:pt-gutter-sm border-t border-outline-subtle overflow-x-auto cb-no-scrollbar"
            >
              <NavLink
                to="/listings"
                end
                className={({ isActive }) =>
                  modePillClass(isActive || location.pathname === '/', 'bg-brand-primary-dark')
                }
              >
                <span>All</span>
              </NavLink>
              <NavLink
                to="/buy-sell"
                className={({ isActive }) => modePillClass(isActive, 'bg-brand-primary-dark')}
              >
                <span className="material-symbols-outlined text-label-lg text-current" aria-hidden="true">
                  sell
                </span>
                <span>Buy &amp; Sell</span>
              </NavLink>
              <NavLink
                to="/exchange"
                className={({ isActive }) => modePillClass(isActive, 'bg-brand-exchange')}
              >
                <span className="material-symbols-outlined text-label-lg text-current" aria-hidden="true">
                  swap_horiz
                </span>
                <span>Exchange</span>
              </NavLink>
              <NavLink
                to="/auctions"
                className={({ isActive }) => modePillClass(isActive, 'bg-brand-secondary')}
              >
                <span className="material-symbols-outlined text-label-lg text-current" aria-hidden="true">
                  gavel
                </span>
                <span>Auctions</span>
              </NavLink>
            </nav>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen ? (
          <div className="border-t border-outline-subtle bg-surface px-gutter-md py-gutter-sm lg:hidden">
            <div className="flex flex-col gap-gutter-xs">
              <Link
                to="/listings"
                onClick={() => setMobileOpen(false)}
                className="rounded px-gutter-md py-gutter-sm font-body text-body-md text-on-surface hover:bg-surface-subtle"
              >
                Browse All Listings
              </Link>
              <Link
                to="/sell"
                onClick={() => setMobileOpen(false)}
                className="rounded bg-primary-soft px-gutter-md py-gutter-sm font-label text-label-lg text-brand-primary-dark"
              >
                + Post Ad
              </Link>
              {user ? (
                <>
                  <Link
                    to="/account/listings"
                    onClick={() => setMobileOpen(false)}
                    className="rounded px-gutter-md py-gutter-sm font-body text-body-md text-on-surface hover:bg-surface-subtle"
                  >
                    My Listings
                  </Link>
                  <Link
                    to="/account/bids"
                    onClick={() => setMobileOpen(false)}
                    className="rounded px-gutter-md py-gutter-sm font-body text-body-md text-on-surface hover:bg-surface-subtle"
                  >
                    My Bids &amp; Exchanges
                  </Link>
                  <Link
                    to="/account/wishlist"
                    onClick={() => setMobileOpen(false)}
                    className="rounded px-gutter-md py-gutter-sm font-body text-body-md text-on-surface hover:bg-surface-subtle"
                  >
                    Saved Items
                  </Link>
                  <Link
                    to="/cart"
                    onClick={() => setMobileOpen(false)}
                    className="rounded px-gutter-md py-gutter-sm font-body text-body-md text-on-surface hover:bg-surface-subtle"
                  >
                    Cart
                  </Link>
                  <Link
                    to="/chat"
                    onClick={() => setMobileOpen(false)}
                    className="rounded px-gutter-md py-gutter-sm font-body text-body-md text-on-surface hover:bg-surface-subtle"
                  >
                    Messages
                  </Link>
                  <Link
                    to="/account/profile"
                    onClick={() => setMobileOpen(false)}
                    className="rounded px-gutter-md py-gutter-sm font-body text-body-md text-on-surface hover:bg-surface-subtle"
                  >
                    Profile &amp; Business
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      logout.mutate()
                      setMobileOpen(false)
                    }}
                    className="rounded px-gutter-md py-gutter-sm text-left font-label text-label-lg text-brand-danger hover:bg-danger-soft"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="rounded px-gutter-md py-gutter-sm font-label text-label-lg text-brand-secondary hover:bg-secondary-soft"
                >
                  Login
                </Link>
              )}
            </div>
          </div>
        ) : null}
      </header>

      <main className="flex-1">
        {isFullBleed ? (
          <Outlet />
        ) : (
          <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg py-gutter-xl">
            <Outlet />
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}
