import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { Heart, LogOut, Menu, MessageSquare, ShoppingCart, X } from 'lucide-react'
import { useAuthStore } from '@/store/auth-store'
import { useLogout } from '@/features/auth/hooks'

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

      {/* 6. Structured Multi-Column Footer (Exact Stitch Layout) */}
      <footer className="bg-gradient-to-r from-primary-soft via-surface-subtle to-secondary-soft border-t border-outline-subtle">
        <div className="h-1 w-full bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-exchange" />
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg py-section">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            {/* Left Space: Logo & Contact Details */}
            <div className="lg:col-span-4 flex flex-col gap-gutter-md">
              <Link
                to="/"
                aria-label="CashlessBazar Home"
                className="inline-flex items-center shrink-0 w-fit hover:opacity-90 transition-opacity"
              >
                <img
                  src="/assets/images/logo.png"
                  alt="CashlessBazar logo"
                  className="h-10 w-auto object-contain"
                />
              </Link>
              <address className="not-italic flex flex-col gap-gutter-sm text-body-md font-body text-on-surface-muted">
                <a
                  href="tel:+913340001234"
                  className="group inline-flex items-center gap-gutter-sm w-fit text-on-surface hover:text-brand-primary-dark transition-colors"
                >
                  <span
                    className="w-7 h-7 rounded-full bg-surface text-brand-primary-dark border border-brand-primary/20 flex items-center justify-center shrink-0 transition-transform group-hover:scale-110"
                    aria-hidden="true"
                  >
                    <span className="material-symbols-outlined text-label-lg">call</span>
                  </span>
                  <span className="group-hover:translate-x-1 transition-transform">+91 33 4000 1234</span>
                </a>
                <a
                  href="mailto:support@cashlessbazar.com"
                  className="group inline-flex items-center gap-gutter-sm w-fit text-on-surface hover:text-brand-secondary transition-colors"
                >
                  <span
                    className="w-7 h-7 rounded-full bg-surface text-brand-secondary border border-brand-secondary/20 flex items-center justify-center shrink-0 transition-transform group-hover:scale-110"
                    aria-hidden="true"
                  >
                    <span className="material-symbols-outlined text-label-lg">mail</span>
                  </span>
                  <span className="group-hover:translate-x-1 transition-transform">support@cashlessbazar.com</span>
                </a>
                <div className="group flex items-start gap-gutter-sm">
                  <span
                    className="w-7 h-7 rounded-full bg-surface text-brand-exchange border border-brand-exchange/20 flex items-center justify-center shrink-0 mt-0.5 transition-transform group-hover:scale-110"
                    aria-hidden="true"
                  >
                    <span className="material-symbols-outlined text-label-lg">location_on</span>
                  </span>
                  <span>
                    P-24B C.I.T. Road, Scheme VIM,
                    <br />
                    1st Floor, Kolkata, West Bengal 700054
                  </span>
                </div>
              </address>
            </div>

            {/* Right Space: 3 Link Columns */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-gutter-xl">
              <div className="flex flex-col gap-gutter-sm">
                <h3 className="font-title text-title-md text-on-surface pb-gutter-xs border-b border-brand-primary/30">
                  CashlessBazar
                </h3>
                <nav aria-label="CashlessBazar links" className="flex flex-col gap-gutter-sm pt-gutter-xs">
                  <Link
                    to="/about-us"
                    className="group inline-flex items-center gap-gutter-xs w-fit font-body text-body-md text-on-surface hover:text-brand-primary-dark hover:translate-x-1 transition-all"
                  >
                    <span className="material-symbols-outlined text-label-lg text-brand-primary-dark" aria-hidden="true">
                      info
                    </span>
                    <span>About CashlessBazar</span>
                  </Link>
                  <Link
                    to="/how-it-works"
                    className="group inline-flex items-center gap-gutter-xs w-fit font-body text-body-md text-on-surface hover:text-brand-primary-dark hover:translate-x-1 transition-all"
                  >
                    <span className="material-symbols-outlined text-label-lg text-brand-primary-dark" aria-hidden="true">
                      swap_horiz
                    </span>
                    <span>How It Works</span>
                  </Link>
                  <Link
                    to="/auction-swap-rules"
                    className="group inline-flex items-center gap-gutter-xs w-fit font-body text-body-md text-on-surface hover:text-brand-primary-dark hover:translate-x-1 transition-all"
                  >
                    <span className="material-symbols-outlined text-label-lg text-brand-primary-dark" aria-hidden="true">
                      gavel
                    </span>
                    <span>Auction &amp; Swap Rules</span>
                  </Link>
                  <Link
                    to="/contact-us"
                    className="group inline-flex items-center gap-gutter-xs w-fit font-body text-body-md text-on-surface hover:text-brand-primary-dark hover:translate-x-1 transition-all"
                  >
                    <span className="material-symbols-outlined text-label-lg text-brand-primary-dark" aria-hidden="true">
                      support_agent
                    </span>
                    <span>Contact Us</span>
                  </Link>
                </nav>
              </div>

              <div className="flex flex-col gap-gutter-sm">
                <h3 className="font-title text-title-md text-on-surface pb-gutter-xs border-b border-brand-secondary/30">
                  Marketplace &amp; Service
                </h3>
                <nav aria-label="Marketplace and Service links" className="flex flex-col gap-gutter-sm pt-gutter-xs">
                  <Link
                    to="/account/listings"
                    className="group inline-flex items-center gap-gutter-xs w-fit font-body text-body-md text-on-surface hover:text-brand-secondary hover:translate-x-1 transition-all"
                  >
                    <span className="material-symbols-outlined text-label-lg text-brand-secondary" aria-hidden="true">
                      inventory_2
                    </span>
                    <span>My Listings</span>
                  </Link>
                  <Link
                    to="/account/bids"
                    className="group inline-flex items-center gap-gutter-xs w-fit font-body text-body-md text-on-surface hover:text-brand-secondary hover:translate-x-1 transition-all"
                  >
                    <span className="material-symbols-outlined text-label-lg text-brand-secondary" aria-hidden="true">
                      local_offer
                    </span>
                    <span>My Bids &amp; Exchanges</span>
                  </Link>
                  <Link
                    to="/account/wishlist"
                    className="group inline-flex items-center gap-gutter-xs w-fit font-body text-body-md text-on-surface hover:text-brand-secondary hover:translate-x-1 transition-all"
                  >
                    <span className="material-symbols-outlined text-label-lg text-brand-secondary" aria-hidden="true">
                      bookmark
                    </span>
                    <span>Saved Items</span>
                  </Link>
                  <Link
                    to="/safety-tips"
                    className="group inline-flex items-center gap-gutter-xs w-fit font-body text-body-md text-on-surface hover:text-brand-secondary hover:translate-x-1 transition-all"
                  >
                    <span className="material-symbols-outlined text-label-lg text-brand-secondary" aria-hidden="true">
                      verified_user
                    </span>
                    <span>Safety Tips</span>
                  </Link>
                </nav>
              </div>

              <div className="flex flex-col gap-gutter-sm">
                <h3 className="font-title text-title-md text-on-surface pb-gutter-xs border-b border-brand-exchange/30">
                  Our Policies &amp; Support
                </h3>
                <nav aria-label="Policies and Support links" className="flex flex-col gap-gutter-sm pt-gutter-xs">
                  <Link
                    to="/privacy-policy"
                    className="group inline-flex items-center gap-gutter-xs w-fit font-body text-body-md text-on-surface hover:text-brand-exchange hover:translate-x-1 transition-all"
                  >
                    <span className="material-symbols-outlined text-label-lg text-brand-exchange" aria-hidden="true">
                      shield
                    </span>
                    <span>Privacy Policy</span>
                  </Link>
                  <Link
                    to="/terms-conditions"
                    className="group inline-flex items-center gap-gutter-xs w-fit font-body text-body-md text-on-surface hover:text-brand-exchange hover:translate-x-1 transition-all"
                  >
                    <span className="material-symbols-outlined text-label-lg text-brand-exchange" aria-hidden="true">
                      description
                    </span>
                    <span>Terms &amp; Conditions</span>
                  </Link>
                  <Link
                    to="/faqs"
                    className="group inline-flex items-center gap-gutter-xs w-fit font-body text-body-md text-on-surface hover:text-brand-exchange hover:translate-x-1 transition-all"
                  >
                    <span className="material-symbols-outlined text-label-lg text-brand-exchange" aria-hidden="true">
                      quiz
                    </span>
                    <span>FAQs</span>
                  </Link>
                  <Link
                    to="/help-center"
                    className="group inline-flex items-center gap-gutter-xs w-fit font-body text-body-md text-on-surface hover:text-brand-exchange hover:translate-x-1 transition-all"
                  >
                    <span className="material-symbols-outlined text-label-lg text-brand-exchange" aria-hidden="true">
                      help
                    </span>
                    <span>Help Center</span>
                  </Link>
                </nav>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Strip: Social Links Left, Copyright Right */}
        <div className="bg-gradient-to-r from-primary-soft/60 via-surface to-secondary-soft/60 border-t border-outline-subtle">
          <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg py-gutter-md flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-sm" aria-label="Social media">
              <a
                href="#facebook"
                aria-label="CashlessBazar on Facebook"
                className="w-8 h-8 rounded-full bg-surface-subtle border border-outline-subtle text-on-surface hover:bg-primary-soft hover:text-brand-primary-dark hover:border-brand-primary hover:-translate-y-0.5 hover:scale-105 flex items-center justify-center transition-all"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5H16.7V5c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V11H7.3v3H10v8h3.5z" />
                </svg>
              </a>
              <a
                href="#instagram"
                aria-label="CashlessBazar on Instagram"
                className="w-8 h-8 rounded-full bg-surface-subtle border border-outline-subtle text-on-surface hover:bg-secondary-soft hover:text-brand-secondary hover:border-brand-secondary hover:-translate-y-0.5 hover:scale-105 flex items-center justify-center transition-all"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9zm9.75 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
                </svg>
              </a>
              <a
                href="#x"
                aria-label="CashlessBazar on X"
                className="w-8 h-8 rounded-full bg-surface-subtle border border-outline-subtle text-on-surface hover:bg-exchange-soft hover:text-brand-exchange hover:border-brand-exchange hover:-translate-y-0.5 hover:scale-105 flex items-center justify-center transition-all"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18.244 2H21.5l-7.11 8.126L22.75 22h-6.545l-5.125-6.704L5.21 22H1.95l7.604-8.69L1.5 2h6.71l4.632 6.126L18.244 2zm-1.14 18h1.804L7.23 3.9H5.294L17.104 20z" />
                </svg>
              </a>
              <a
                href="#linkedin"
                aria-label="CashlessBazar on LinkedIn"
                className="w-8 h-8 rounded-full bg-surface-subtle border border-outline-subtle text-on-surface hover:bg-secondary-soft hover:text-brand-secondary hover:border-brand-secondary hover:-translate-y-0.5 hover:scale-105 flex items-center justify-center transition-all"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6.94 8.5H3.56V20h3.38V8.5zM5.25 3.5a1.96 1.96 0 1 0 0 3.92 1.96 1.96 0 0 0 0-3.92zM20.44 13.4c0-3.03-1.62-4.44-3.78-4.44-1.74 0-2.52.96-2.96 1.63V8.5h-3.37c.04 1.07 0 11.5 0 11.5h3.37v-6.42c0-.34.03-.68.13-.93.27-.68.9-1.39 1.95-1.39 1.38 0 1.93 1.05 1.93 2.59V20h3.38v-6.6h-.65z" />
                </svg>
              </a>
              <a
                href="#youtube"
                aria-label="CashlessBazar on YouTube"
                className="w-8 h-8 rounded-full bg-surface-subtle border border-outline-subtle text-on-surface hover:bg-primary-soft hover:text-brand-primary-dark hover:border-brand-primary hover:-translate-y-0.5 hover:scale-105 flex items-center justify-center transition-all"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46A2.75 2.75 0 0 0 2.42 7.19 28.6 28.6 0 0 0 2 12a28.6 28.6 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95A28.6 28.6 0 0 0 22 12a28.6 28.6 0 0 0-.42-4.81zM10 15.2V8.8l5.5 3.2-5.5 3.2z" />
                </svg>
              </a>
            </div>

            <p className="font-body text-body-md text-on-surface-muted text-center sm:text-right">
              Copyright © 2026 CashlessBazar.com. All Rights Reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
