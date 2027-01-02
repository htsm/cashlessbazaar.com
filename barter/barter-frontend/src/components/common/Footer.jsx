import { Link } from 'react-router-dom'

export function Footer() {
  return (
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
              href="https://www.facebook.com/cashlessbazar"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="CashlessBazar on Facebook"
              className="w-8 h-8 rounded-full bg-surface-subtle border border-outline-subtle text-on-surface hover:bg-primary-soft hover:text-brand-primary-dark hover:border-brand-primary hover:-translate-y-0.5 hover:scale-105 flex items-center justify-center transition-all"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5H16.7V5c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V11H7.3v3H10v8h3.5z" />
              </svg>
            </a>
            <a
              href="https://www.instagram.com/cashlessbazar/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="CashlessBazar on Instagram"
              className="w-8 h-8 rounded-full bg-surface-subtle border border-outline-subtle text-on-surface hover:bg-secondary-soft hover:text-brand-secondary hover:border-brand-secondary hover:-translate-y-0.5 hover:scale-105 flex items-center justify-center transition-all"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9zm9.75 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
              </svg>
            </a>
            <a
              href="https://x.com/cashlessbazar"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="CashlessBazar on X"
              className="w-8 h-8 rounded-full bg-surface-subtle border border-outline-subtle text-on-surface hover:bg-exchange-soft hover:text-brand-exchange hover:border-brand-exchange hover:-translate-y-0.5 hover:scale-105 flex items-center justify-center transition-all"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M18.244 2H21.5l-7.11 8.126L22.75 22h-6.545l-5.125-6.704L5.21 22H1.95l7.604-8.69L1.5 2h6.71l4.632 6.126L18.244 2zm-1.14 18h1.804L7.23 3.9H5.294L17.104 20z" />
              </svg>
            </a>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="CashlessBazar on LinkedIn"
              className="w-8 h-8 rounded-full bg-surface-subtle border border-outline-subtle text-on-surface hover:bg-secondary-soft hover:text-brand-secondary hover:border-brand-secondary hover:-translate-y-0.5 hover:scale-105 flex items-center justify-center transition-all"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6.94 8.5H3.56V20h3.38V8.5zM5.25 3.5a1.96 1.96 0 1 0 0 3.92 1.96 1.96 0 0 0 0-3.92zM20.44 13.4c0-3.03-1.62-4.44-3.78-4.44-1.74 0-2.52.96-2.96 1.63V8.5h-3.37c.04 1.07 0 11.5 0 11.5h3.37v-6.42c0-.34.03-.68.13-.93.27-.68.9-1.39 1.95-1.39 1.38 0 1.93 1.05 1.93 2.59V20h3.38v-6.6h-.65z" />
              </svg>
            </a>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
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
  )
}
