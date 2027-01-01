import { Link } from 'react-router-dom'

export function AboutUsPage() {
  return (
    <div>
      {/* 2. About Hero & Mission */}
      <section className="bg-surface-subtle border-b border-outline-subtle">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg py-gutter-xl lg:py-section">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-gutter-xs text-label-md font-label text-on-surface-muted mb-gutter-lg">
            <Link to="/" className="hover:text-brand-primary-dark transition-colors">
              Home
            </Link>
            <span className="material-symbols-outlined text-label-md" aria-hidden="true">
              chevron_right
            </span>
            <span className="text-on-surface">About CashlessBazar</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            {/* Left: Story & Mission */}
            <div className="lg:col-span-6 flex flex-col gap-gutter-md">
              <div className="inline-flex items-center gap-gutter-xs self-start bg-primary-soft text-brand-primary-dark px-gutter-sm py-gutter-xs rounded-full border border-outline-subtle">
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  info
                </span>
                <span className="font-label text-label-md">Our Story &amp; Mission</span>
              </div>

              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
                A Smarter, Community-First Way to Buy, Swap &amp; Bid
              </h1>

              <p className="font-body text-body-lg text-on-surface-muted">
                CashlessBazar was built in Kolkata with a simple belief: great pre-owned items deserve a second life without friction or unnecessary middlemen. Whether you want to sell for a fair fixed price, swap gear directly item-for-item, or compete in transparent timed auctions, everything happens in one calm, trustworthy marketplace.
              </p>

              <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-xs">
                <Link
                  to="/"
                  className="inline-flex items-center justify-center gap-gutter-xs bg-brand-primary-dark hover:bg-brand-primary text-on-brand px-gutter-lg py-gutter-sm rounded-[8px] font-label text-label-lg transition-colors"
                >
                  <span>Explore Marketplace</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </Link>
                <Link
                  to="/exchange"
                  className="inline-flex items-center justify-center gap-gutter-xs bg-surface border border-outline-subtle hover:border-brand-exchange text-on-surface px-gutter-lg py-gutter-sm rounded-[8px] font-label text-label-lg transition-colors"
                >
                  <span className="material-symbols-outlined text-title-md text-brand-exchange" aria-hidden="true">
                    swap_horiz
                  </span>
                  <span>Try Item Exchange</span>
                </Link>
              </div>
            </div>

            {/* Right: Visual Showcase Card */}
            <div className="lg:col-span-6">
              <div className="relative rounded-lg overflow-hidden border border-outline-subtle bg-surface shadow-sm">
                <img
                  src="/assets/images/item-01.png"
                  alt="People browsing and trading quality pre-owned electronics and lifestyle items on CashlessBazar"
                  className="w-full h-72 sm:h-80 object-cover"
                />
                <div className="p-gutter-md bg-surface border-t border-outline-subtle grid grid-cols-3 gap-gutter-md text-center">
                  <div>
                    <p className="font-display text-headline-md text-brand-primary-dark">3 Modes</p>
                    <p className="font-body text-body-md text-on-surface-muted">Buy, Swap &amp; Bid</p>
                  </div>
                  <div className="border-x border-outline-subtle px-gutter-xs">
                    <p className="font-display text-headline-md text-brand-secondary">0% Fee</p>
                    <p className="font-body text-body-md text-on-surface-muted">Direct Local Deals</p>
                  </div>
                  <div>
                    <p className="font-display text-headline-md text-brand-exchange">Verified</p>
                    <p className="font-body text-body-md text-on-surface-muted">Community Profiles</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Community Milestones */}
      <section className="bg-surface border-b border-outline-subtle">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg py-gutter-xl">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md">
            <div className="bg-surface-subtle border border-outline-subtle rounded-lg p-gutter-md flex flex-col gap-gutter-xs">
              <span className="material-symbols-outlined text-title-lg text-brand-primary-dark" aria-hidden="true">
                inventory_2
              </span>
              <p className="font-display text-headline-lg text-on-surface">50,000+</p>
              <p className="font-body text-body-md text-on-surface-muted">
                Active local listings across electronics, bikes, home &amp; collectibles
              </p>
            </div>
            <div className="bg-surface-subtle border border-outline-subtle rounded-lg p-gutter-md flex flex-col gap-gutter-xs">
              <span className="material-symbols-outlined text-title-lg text-brand-exchange" aria-hidden="true">
                swap_horiz
              </span>
              <p className="font-display text-headline-lg text-on-surface">18,400+</p>
              <p className="font-body text-body-md text-on-surface-muted">
                Cashless item-for-item swaps completed safely
              </p>
            </div>
            <div className="bg-surface-subtle border border-outline-subtle rounded-lg p-gutter-md flex flex-col gap-gutter-xs">
              <span className="material-symbols-outlined text-title-lg text-brand-secondary" aria-hidden="true">
                gavel
              </span>
              <p className="font-display text-headline-lg text-on-surface">4,200+</p>
              <p className="font-body text-body-md text-on-surface-muted">
                Transparent live timed auctions won by local bidders
              </p>
            </div>
            <div className="bg-surface-subtle border border-outline-subtle rounded-lg p-gutter-md flex flex-col gap-gutter-xs">
              <span className="material-symbols-outlined text-title-lg text-brand-primary-dark" aria-hidden="true">
                location_city
              </span>
              <p className="font-display text-headline-lg text-on-surface">28 Cities</p>
              <p className="font-body text-body-md text-on-surface-muted">
                Growing neighborhoods anchored by our Kolkata hub
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Three Core Marketplace Pillars */}
      <section className="bg-surface-subtle border-b border-outline-subtle" aria-labelledby="pillars-heading">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg py-section">
          <div className="max-w-2xl mb-gutter-xl">
            <h2 id="pillars-heading" className="font-display text-headline-lg text-on-surface mb-gutter-xs">
              Three Ways We Make Local Trading Effortless
            </h2>
            <p className="font-body text-body-lg text-on-surface-muted">
              Every item and every trader is different. Choose the mode that fits your deal best.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            {/* Pillar 1: Buy & Sell */}
            <article className="pillar-card bg-surface border border-outline-subtle rounded-lg overflow-hidden flex flex-col">
              <div className="h-44 overflow-hidden bg-surface-muted">
                <img src="/assets/images/item-01.png" alt="Fixed-price Buy and Sell listings" className="w-full h-full object-cover" />
              </div>
              <div className="p-gutter-lg flex-1 flex flex-col gap-gutter-sm">
                <div className="inline-flex items-center gap-gutter-xs self-start bg-primary-soft text-brand-primary-dark px-gutter-sm py-gutter-xs rounded-full font-label text-label-md">
                  <span className="material-symbols-outlined text-label-md" aria-hidden="true">
                    sell
                  </span>
                  <span>Buy &amp; Sell</span>
                </div>
                <h3 className="font-title text-title-lg text-on-surface">Clean Fixed-Price Deals</h3>
                <p className="font-body text-body-md text-on-surface-muted flex-1">
                  List used phones, cameras, furniture, and vehicles in minutes. Buyers filter by city and condition and connect directly for quick local pickup.
                </p>
                <Link to="/buy-sell" className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-brand-primary-dark hover:underline pt-gutter-xs">
                  <span>Browse Buy &amp; Sell</span>
                  <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                    arrow_forward
                  </span>
                </Link>
              </div>
            </article>

            {/* Pillar 2: Exchange */}
            <article className="pillar-card bg-surface border border-outline-subtle rounded-lg overflow-hidden flex flex-col">
              <div className="h-44 overflow-hidden bg-surface-muted">
                <img src="/assets/images/item-02.png" alt="Direct item-for-item exchange" className="w-full h-full object-cover" />
              </div>
              <div className="p-gutter-lg flex-1 flex flex-col gap-gutter-sm">
                <div className="inline-flex items-center gap-gutter-xs self-start bg-exchange-soft text-brand-exchange px-gutter-sm py-gutter-xs rounded-full font-label text-label-md">
                  <span className="material-symbols-outlined text-label-md" aria-hidden="true">
                    swap_horiz
                  </span>
                  <span>Item Exchange</span>
                </div>
                <h3 className="font-title text-title-lg text-on-surface">Cashless Item-for-Item Swaps</h3>
                <p className="font-body text-body-md text-on-surface-muted flex-1">
                  Trade what you have for what you needâ€”without spending cash. State your desired swap item and agree on fair value with nearby members.
                </p>
                <Link to="/exchange" className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-brand-exchange hover:underline pt-gutter-xs">
                  <span>Explore Exchanges</span>
                  <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                    arrow_forward
                  </span>
                </Link>
              </div>
            </article>

            {/* Pillar 3: Auctions */}
            <article className="pillar-card bg-surface border border-outline-subtle rounded-lg overflow-hidden flex flex-col">
              <div className="h-44 overflow-hidden bg-surface-muted">
                <img src="/assets/images/item-03.png" alt="Live timed auctions" className="w-full h-full object-cover" />
              </div>
              <div className="p-gutter-lg flex-1 flex flex-col gap-gutter-sm">
                <div className="inline-flex items-center gap-gutter-xs self-start bg-secondary-soft text-brand-secondary px-gutter-sm py-gutter-xs rounded-full font-label text-label-md">
                  <span className="material-symbols-outlined text-label-md" aria-hidden="true">
                    gavel
                  </span>
                  <span>Live Auctions</span>
                </div>
                <h3 className="font-title text-title-lg text-on-surface">Transparent Timed Bidding</h3>
                <p className="font-body text-body-md text-on-surface-muted flex-1">
                  Discover vintage watches, collectibles, and flagship gadgets in live countdown auctions with clear minimum increments and zero hidden fees.
                </p>
                <Link to="/auctions" className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-brand-secondary hover:underline pt-gutter-xs">
                  <span>View Live Auctions</span>
                  <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                    arrow_forward
                  </span>
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 5. Trust & Safety Standards */}
      <section className="bg-surface border-b border-outline-subtle">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg py-section">
          <div className="max-w-2xl mb-gutter-xl">
            <h2 className="font-display text-headline-lg text-on-surface mb-gutter-xs">
              Built Around Trust &amp; Transparency
            </h2>
            <p className="font-body text-body-lg text-on-surface-muted">
              Our platform guidelines are designed to keep every meetup, swap, and auction clear and stress-free.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            <div className="bg-surface-subtle border border-outline-subtle rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
              <span className="w-10 h-10 rounded-full bg-primary-soft text-brand-primary-dark flex items-center justify-center">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  verified_user
                </span>
              </span>
              <h3 className="font-title text-title-md text-on-surface">Verified Local Sellers</h3>
              <p className="font-body text-body-md text-on-surface-muted">
                Every listing includes clear condition tags, real product photos, and verified neighborhood locations so you know who you are dealing with.
              </p>
            </div>

            <div className="bg-surface-subtle border border-outline-subtle rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
              <span className="w-10 h-10 rounded-full bg-secondary-soft text-brand-secondary flex items-center justify-center">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  balance
                </span>
              </span>
              <h3 className="font-title text-title-md text-on-surface">Fair Auction &amp; Swap Rules</h3>
              <p className="font-body text-body-md text-on-surface-muted">
                Countdown timers, bid histories, and swap condition checklists ensure both parties agree on expectations before meeting.
              </p>
            </div>

            <div className="bg-surface-subtle border border-outline-subtle rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
              <span className="w-10 h-10 rounded-full bg-exchange-soft text-brand-exchange flex items-center justify-center">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  handshake
                </span>
              </span>
              <h3 className="font-title text-title-md text-on-surface">Safe Public Meetups</h3>
              <p className="font-body text-body-md text-on-surface-muted">
                We encourage inspecting items in person at well-lit public places and completing deals only once both sides are satisfied.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Kolkata Office & Ready to Trade CTA */}
      <section className="bg-surface-subtle">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg py-gutter-xl">
          <div className="bg-surface border border-outline-subtle rounded-lg p-gutter-lg sm:p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-7 flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md text-brand-primary-dark uppercase tracking-wider">
                Headquarters &amp; Support
              </span>
              <h2 className="font-display text-headline-lg text-on-surface">Visit or Reach Our Kolkata Team</h2>
              <p className="font-body text-body-md text-on-surface-muted">
                Have feedback on a listing, swap rule, or partnership idea? Our support desk is available Monday to Saturday, 9:30 AM â€“ 6:30 PM IST.
              </p>
              <div className="flex flex-wrap gap-gutter-md pt-gutter-xs text-body-md font-body">
                <a href="tel:+913340001234" className="inline-flex items-center gap-gutter-xs text-brand-primary-dark hover:underline">
                  <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                    call
                  </span>
                  <span>+91 33 4000 1234</span>
                </a>
                <a href="mailto:support@cashlessbazar.com" className="inline-flex items-center gap-gutter-xs text-brand-secondary hover:underline">
                  <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                    mail
                  </span>
                  <span>support@cashlessbazar.com</span>
                </a>
              </div>
              <p className="font-body text-body-md text-on-surface-muted inline-flex items-start gap-gutter-xs">
                <span className="material-symbols-outlined text-label-lg text-brand-exchange mt-0.5" aria-hidden="true">
                  location_on
                </span>
                <span>P-24B C.I.T. Road, Scheme VIM, 1st Floor, Kolkata, West Bengal 700054</span>
              </p>
            </div>
            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-gutter-sm lg:items-end">
              <Link
                to="/"
                className="w-full sm:w-auto lg:w-64 inline-flex items-center justify-center gap-gutter-xs bg-brand-primary-dark hover:bg-brand-primary text-on-brand px-gutter-lg py-gutter-sm rounded-[8px] font-label text-label-lg transition-colors"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  storefront
                </span>
                <span>Start Browsing Deals</span>
              </Link>
              <Link
                to="/auctions"
                className="w-full sm:w-auto lg:w-64 inline-flex items-center justify-center gap-gutter-xs bg-surface border border-outline-subtle hover:border-brand-secondary text-on-surface px-gutter-lg py-gutter-sm rounded-[8px] font-label text-label-lg transition-colors"
              >
                <span className="material-symbols-outlined text-title-md text-brand-secondary" aria-hidden="true">
                  gavel
                </span>
                <span>Join Live Auctions</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

