import { useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'sonner'

function StitchPageHeader({ breadcrumb, breadcrumbColor = 'text-brand-primary-dark', title, subtitle }) {
  return (
    <section className="bg-surface-subtle border-b border-outline-subtle">
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg py-gutter-xl">
        <div className="max-w-3xl flex flex-col gap-gutter-sm">
          <nav aria-label="Breadcrumb" className="flex items-center gap-gutter-xs text-on-surface-muted font-label text-label-md">
            <Link to="/" className="hover:text-brand-secondary transition-colors">
              Home
            </Link>
            <span className="material-symbols-outlined text-label-md" aria-hidden="true">
              chevron_right
            </span>
            <span className={`font-label ${breadcrumbColor}`}>{breadcrumb}</span>
          </nav>
          <h1 className="font-display text-display-lg-mobile sm:text-display-lg text-on-surface text-balance">
            {title}
          </h1>
          <p className="font-body text-body-lg text-on-surface-muted text-pretty">
            {subtitle}
          </p>
        </div>
      </div>
    </section>
  )
}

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
                  Trade what you have for what you need—without spending cash. State your desired swap item and agree on fair value with nearby members.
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
                Have feedback on a listing, swap rule, or partnership idea? Our support desk is available Monday to Saturday, 9:30 AM – 6:30 PM IST.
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

const HOW_IT_WORKS_FLOWS = {
  sale: {
    steps: [
      {
        num: '01',
        icon: 'add_a_photo',
        title: 'Post Your Listing',
        desc: 'Upload clear photos, choose the condition tag, set a fair fixed price, and tag your city neighborhood.',
      },
      {
        num: '02',
        icon: 'forum',
        title: 'Connect Directly',
        desc: 'Interested local buyers send quick inquiries with zero middlemen. Agree on a public meetup spot and time.',
      },
      {
        num: '03',
        icon: 'handshake',
        title: 'Inspect & Close',
        desc: 'The buyer inspects the item in person, confirms it matches the listing, and completes the deal with 0% platform fee.',
      },
    ],
    badgeClass: 'text-brand-primary-dark bg-primary-soft',
    iconClass: 'text-brand-primary-dark',
    panelBg: 'bg-primary-soft/50',
    image: '/assets/images/item-01.png',
    alt: 'Buy and Sell fixed price deals',
    ctaTitle: 'Ready for Fixed-Price Deals?',
    ctaDesc: 'Browse verified local electronics, furniture, bikes, and more.',
    ctaLabel: 'Browse Buy & Sell',
    ctaTo: '/buy-sell',
    ctaBtnClass: 'bg-brand-primary-dark hover:bg-brand-primary text-on-brand',
  },
  exchange: {
    steps: [
      {
        num: '01',
        icon: 'inventory_2',
        title: 'List What You Have',
        desc: 'Post your item and clearly mention what you are looking to swap it for—like a camera, tablet, or bicycle.',
      },
      {
        num: '02',
        icon: 'swap_horiz',
        title: 'Match & Propose',
        desc: 'Review incoming swap proposals, compare item condition and estimated value, and accept the best match.',
      },
      {
        num: '03',
        icon: 'verified',
        title: 'Swap Cash-Free',
        desc: 'Meet in a safe public spot, test both items side by side, and complete a direct item-for-item exchange.',
      },
    ],
    badgeClass: 'text-brand-exchange bg-exchange-soft',
    iconClass: 'text-brand-exchange',
    panelBg: 'bg-exchange-soft/60',
    image: '/assets/images/item-02.png',
    alt: 'Cashless item-for-item exchange',
    ctaTitle: 'Trade Without Spending Cash',
    ctaDesc: 'See what community members are offering to swap nearby.',
    ctaLabel: 'Explore Exchange',
    ctaTo: '/exchange',
    ctaBtnClass: 'bg-brand-exchange hover:opacity-90 text-on-brand',
  },
  auction: {
    steps: [
      {
        num: '01',
        icon: 'timer',
        title: 'Pick a Live Lot',
        desc: 'Browse timed auctions with clear starting bids, minimum increments, and live countdown timers.',
      },
      {
        num: '02',
        icon: 'gavel',
        title: 'Place Your Bid',
        desc: 'Submit a bid in one click. Every bid updates the current high bid transparently in real time.',
      },
      {
        num: '03',
        icon: 'emoji_events',
        title: 'Win & Pick Up',
        desc: 'When the timer ends, the highest verified bidder connects with the seller to inspect and collect the item.',
      },
    ],
    badgeClass: 'text-brand-secondary bg-secondary-soft',
    iconClass: 'text-brand-secondary',
    panelBg: 'bg-secondary-soft/60',
    image: '/assets/images/item-03.png',
    alt: 'Live timed auctions',
    ctaTitle: 'Join Live Bidding Now',
    ctaDesc: 'Discover vintage watches, collectibles, and flagship gadgets.',
    ctaLabel: 'View Live Auctions',
    ctaTo: '/auctions',
    ctaBtnClass: 'bg-brand-secondary hover:bg-brand-primary-dark text-on-brand',
  },
}

export function HowItWorksPage() {
  const [activeFlow, setActiveFlow] = useState('sale')
  const flow = HOW_IT_WORKS_FLOWS[activeFlow]

  return (
    <div>
      {/* 2. Hero Header */}
      <section className="bg-surface-subtle border-b border-outline-subtle">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg py-gutter-xl lg:py-section">
          <nav aria-label="Breadcrumb" className="flex items-center gap-gutter-xs text-label-md font-label text-on-surface-muted mb-gutter-lg">
            <Link to="/" className="hover:text-brand-primary-dark transition-colors">
              Home
            </Link>
            <span className="material-symbols-outlined text-label-md" aria-hidden="true">
              chevron_right
            </span>
            <span className="text-on-surface">How It Works</span>
          </nav>

          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <div className="inline-flex items-center gap-gutter-xs self-start bg-primary-soft text-brand-primary-dark px-gutter-sm py-gutter-xs rounded-full border border-outline-subtle">
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                swap_horiz
              </span>
              <span className="font-label text-label-md">Step-by-Step Guide</span>
            </div>

            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
              How CashlessBazar Works: Buy, Swap &amp; Bid in 3 Simple Steps
            </h1>

            <p className="font-body text-body-lg text-on-surface-muted">
              Whether you are selling a gadget for a fixed price, swapping items directly without cash, or bidding in a timed auction, every deal follows a clear, transparent flow.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Interactive Mode Walkthrough */}
      <section className="bg-surface border-b border-outline-subtle" aria-labelledby="walkthrough-heading">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg py-section">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
            <div>
              <h2 id="walkthrough-heading" className="font-display text-headline-lg text-on-surface mb-gutter-xs">
                Choose a Mode to See the Flow
              </h2>
              <p className="font-body text-body-md text-on-surface-muted">
                Select Buy &amp; Sell, Item Exchange, or Live Auctions below.
              </p>
            </div>

            {/* Interactive Mode Tabs */}
            <div className="inline-flex flex-wrap items-center gap-gutter-xs bg-surface-subtle p-gutter-xs rounded-lg border border-outline-subtle" role="tablist" aria-label="Marketplace mode walkthrough">
              <button
                type="button"
                role="tab"
                aria-selected={activeFlow === 'sale'}
                onClick={() => setActiveFlow('sale')}
                className={`inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-[8px] font-label text-label-md transition-colors ${
                  activeFlow === 'sale'
                    ? 'bg-brand-primary-dark text-on-brand'
                    : 'text-on-surface hover:bg-surface'
                }`}
              >
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  sell
                </span>
                <span>Buy &amp; Sell</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeFlow === 'exchange'}
                onClick={() => setActiveFlow('exchange')}
                className={`inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-[8px] font-label text-label-md transition-colors ${
                  activeFlow === 'exchange'
                    ? 'bg-brand-exchange text-on-brand'
                    : 'text-on-surface hover:bg-surface'
                }`}
              >
                <span className={`material-symbols-outlined text-label-lg ${activeFlow === 'exchange' ? '' : 'text-brand-exchange'}`} aria-hidden="true">
                  swap_horiz
                </span>
                <span>Item Exchange</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeFlow === 'auction'}
                onClick={() => setActiveFlow('auction')}
                className={`inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-[8px] font-label text-label-md transition-colors ${
                  activeFlow === 'auction'
                    ? 'bg-brand-secondary text-on-brand'
                    : 'text-on-surface hover:bg-surface'
                }`}
              >
                <span className={`material-symbols-outlined text-label-lg ${activeFlow === 'auction' ? '' : 'text-brand-secondary'}`} aria-hidden="true">
                  gavel
                </span>
                <span>Live Auctions</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
              {flow.steps.map((step) => (
                <article
                  key={step.num}
                  className="bg-surface-subtle border border-outline-subtle rounded-lg p-gutter-lg flex flex-col gap-gutter-sm"
                >
                  <div className="flex items-center justify-between">
                    <span className={`font-mono text-label-lg px-gutter-sm py-gutter-xs rounded ${flow.badgeClass}`}>
                      {step.num}
                    </span>
                    <span className={`material-symbols-outlined text-title-lg ${flow.iconClass}`} aria-hidden="true">
                      {step.icon}
                    </span>
                  </div>
                  <h3 className="font-title text-title-md text-on-surface">{step.title}</h3>
                  <p className="font-body text-body-md text-on-surface-muted">{step.desc}</p>
                </article>
              ))}
            </div>
            <div className={`lg:col-span-4 ${flow.panelBg} border border-outline-subtle rounded-lg overflow-hidden flex flex-col`}>
              <img src={flow.image} alt={flow.alt} className="w-full h-40 object-cover" />
              <div className="p-gutter-lg flex-1 flex flex-col justify-between gap-gutter-md">
                <div>
                  <h3 className="font-title text-title-md text-on-surface mb-gutter-xs">{flow.ctaTitle}</h3>
                  <p className="font-body text-body-md text-on-surface-muted">{flow.ctaDesc}</p>
                </div>
                <Link
                  to={flow.ctaTo}
                  className={`inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-[8px] font-label text-label-lg transition-colors ${flow.ctaBtnClass}`}
                >
                  <span>{flow.ctaLabel}</span>
                  <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                    arrow_forward
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Mode Comparison Table */}
      <section className="bg-surface-subtle border-b border-outline-subtle">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg py-section">
          <div className="max-w-2xl mb-gutter-xl">
            <h2 className="font-display text-headline-lg text-on-surface mb-gutter-xs">
              Compare Trading Modes at a Glance
            </h2>
            <p className="font-body text-body-md text-on-surface-muted">
              Not sure which option fits your item? Use this quick breakdown.
            </p>
          </div>

          <div className="bg-surface border border-outline-subtle rounded-lg overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-outline-subtle bg-surface-subtle">
                  <th className="py-gutter-md px-gutter-lg font-title text-title-md text-on-surface">Feature</th>
                  <th className="py-gutter-md px-gutter-lg font-title text-title-md text-brand-primary-dark">Buy &amp; Sell</th>
                  <th className="py-gutter-md px-gutter-lg font-title text-title-md text-brand-exchange">Item Exchange</th>
                  <th className="py-gutter-md px-gutter-lg font-title text-title-md text-brand-secondary">Live Auctions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-subtle font-body text-body-md text-on-surface-muted">
                <tr>
                  <td className="py-gutter-md px-gutter-lg font-label text-on-surface">Best For</td>
                  <td className="py-gutter-md px-gutter-lg">Everyday phones, bikes &amp; home gear</td>
                  <td className="py-gutter-md px-gutter-lg">Upgrading or swapping without cash</td>
                  <td className="py-gutter-md px-gutter-lg">Collectibles, watches &amp; high-demand items</td>
                </tr>
                <tr>
                  <td className="py-gutter-md px-gutter-lg font-label text-on-surface">Pricing Format</td>
                  <td className="py-gutter-md px-gutter-lg">Fixed asking price</td>
                  <td className="py-gutter-md px-gutter-lg">Direct item-for-item value match</td>
                  <td className="py-gutter-md px-gutter-lg">Competitive bids above reserve</td>
                </tr>
                <tr>
                  <td className="py-gutter-md px-gutter-lg font-label text-on-surface">Typical Timeline</td>
                  <td className="py-gutter-md px-gutter-lg">Same-day local pickup</td>
                  <td className="py-gutter-md px-gutter-lg">1–3 days to match &amp; meet</td>
                  <td className="py-gutter-md px-gutter-lg">Fixed countdown window (24–72 hrs)</td>
                </tr>
                <tr>
                  <td className="py-gutter-md px-gutter-lg font-label text-on-surface">Platform Commission</td>
                  <td className="py-gutter-md px-gutter-lg text-brand-primary-dark">0% Fee</td>
                  <td className="py-gutter-md px-gutter-lg text-brand-exchange">0% Fee</td>
                  <td className="py-gutter-md px-gutter-lg text-brand-secondary">0% Fee</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 5. Safe Trading Checklist */}
      <section className="bg-surface">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg py-section">
          <div className="max-w-2xl mb-gutter-xl">
            <h2 className="font-display text-headline-lg text-on-surface mb-gutter-xs">
              4 Golden Rules for Safe Local Deals
            </h2>
            <p className="font-body text-body-md text-on-surface-muted">
              Keep every exchange, sale, and auction pickup smooth and worry-free.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
            <div className="bg-surface-subtle border border-outline-subtle rounded-lg p-gutter-lg flex flex-col gap-gutter-xs">
              <span className="material-symbols-outlined text-title-lg text-brand-primary-dark" aria-hidden="true">
                fact_check
              </span>
              <h3 className="font-title text-title-md text-on-surface">Check Details First</h3>
              <p className="font-body text-body-md text-on-surface-muted">
                Review condition tags, photos, and included accessories before confirming a meetup.
              </p>
            </div>
            <div className="bg-surface-subtle border border-outline-subtle rounded-lg p-gutter-lg flex flex-col gap-gutter-xs">
              <span className="material-symbols-outlined text-title-lg text-brand-secondary" aria-hidden="true">
                location_on
              </span>
              <h3 className="font-title text-title-md text-on-surface">Meet in Public</h3>
              <p className="font-body text-body-md text-on-surface-muted">
                Choose busy, well-lit public spots like metro stations, cafes, or shopping plazas.
              </p>
            </div>
            <div className="bg-surface-subtle border border-outline-subtle rounded-lg p-gutter-lg flex flex-col gap-gutter-xs">
              <span className="material-symbols-outlined text-title-lg text-brand-exchange" aria-hidden="true">
                search_check
              </span>
              <h3 className="font-title text-title-md text-on-surface">Test Before Handover</h3>
              <p className="font-body text-body-md text-on-surface-muted">
                Power on electronics, check serial numbers, and verify functionality on the spot.
              </p>
            </div>
            <div className="bg-surface-subtle border border-outline-subtle rounded-lg p-gutter-lg flex flex-col gap-gutter-xs">
              <span className="material-symbols-outlined text-title-lg text-brand-primary-dark" aria-hidden="true">
                verified_user
              </span>
              <h3 className="font-title text-title-md text-on-surface">No Advance Transfers</h3>
              <p className="font-body text-body-md text-on-surface-muted">
                Never send deposits before seeing the item in person. Complete deals face-to-face.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export function AuctionSwapRulesPage() {
  return (
    <div>
      {/* 2. Hero Header */}
      <section className="bg-surface-subtle border-b border-outline-subtle">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg py-gutter-xl lg:py-section">
          <nav aria-label="Breadcrumb" className="flex items-center gap-gutter-xs text-label-md font-label text-on-surface-muted mb-gutter-lg">
            <Link to="/" className="hover:text-brand-primary-dark transition-colors">
              Home
            </Link>
            <span className="material-symbols-outlined text-label-md" aria-hidden="true">
              chevron_right
            </span>
            <span className="text-on-surface">Auction &amp; Swap Rules</span>
          </nav>

          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <div className="inline-flex items-center gap-gutter-xs self-start bg-secondary-soft text-brand-secondary px-gutter-sm py-gutter-xs rounded-full border border-outline-subtle">
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                gavel
              </span>
              <span className="font-label text-label-md">Marketplace Guidelines</span>
            </div>

            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
              Auction &amp; Swap Rules for Fair, Transparent Trading
            </h1>

            <p className="font-body text-body-lg text-on-surface-muted">
              Clear rules keep every live auction and item-for-item exchange trustworthy. Please review these guidelines before placing a bid or proposing a swap.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Auction Rules & Swap Rules Side-by-Side */}
      <section className="bg-surface border-b border-outline-subtle">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg py-section">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl">
            {/* Live Auction Rules */}
            <article className="bg-surface-subtle border border-outline-subtle rounded-lg p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-lg">
              <div className="flex items-center justify-between gap-gutter-md pb-gutter-md border-b border-outline-subtle">
                <div className="flex items-center gap-gutter-sm">
                  <span className="w-10 h-10 rounded-full bg-secondary-soft text-brand-secondary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      gavel
                    </span>
                  </span>
                  <div>
                    <h2 className="font-display text-headline-md text-on-surface">Live Auction Rules</h2>
                    <p className="font-body text-body-md text-on-surface-muted">For bidders &amp; auction sellers</p>
                  </div>
                </div>
                <span className="bg-secondary-soft text-brand-secondary px-gutter-sm py-gutter-xs rounded-full font-label text-label-md">
                  Timed Lots
                </span>
              </div>

              <ol className="flex flex-col gap-gutter-md">
                <li className="flex items-start gap-gutter-sm">
                  <span className="font-mono text-label-md text-brand-secondary bg-secondary-soft px-gutter-sm py-gutter-xs rounded shrink-0">
                    01
                  </span>
                  <div>
                    <h3 className="font-title text-title-md text-on-surface">Binding Bids</h3>
                    <p className="font-body text-body-md text-on-surface-muted">
                      Every bid placed is a serious commitment to buy the item at your bid price if you win when the countdown ends.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-gutter-sm">
                  <span className="font-mono text-label-md text-brand-secondary bg-secondary-soft px-gutter-sm py-gutter-xs rounded shrink-0">
                    02
                  </span>
                  <div>
                    <h3 className="font-title text-title-md text-on-surface">Minimum Bid Increments</h3>
                    <p className="font-body text-body-md text-on-surface-muted">
                      New bids must meet or exceed the lot&apos;s stated increment step so bidding remains orderly and fair.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-gutter-sm">
                  <span className="font-mono text-label-md text-brand-secondary bg-secondary-soft px-gutter-sm py-gutter-xs rounded shrink-0">
                    03
                  </span>
                  <div>
                    <h3 className="font-title text-title-md text-on-surface">Honest Reserve &amp; Condition</h3>
                    <p className="font-body text-body-md text-on-surface-muted">
                      Sellers cannot cancel an active auction once bids are placed or misrepresent flaws in the lot description.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-gutter-sm">
                  <span className="font-mono text-label-md text-brand-secondary bg-secondary-soft px-gutter-sm py-gutter-xs rounded shrink-0">
                    04
                  </span>
                  <div>
                    <h3 className="font-title text-title-md text-on-surface">48-Hour Winner Pickup</h3>
                    <p className="font-body text-body-md text-on-surface-muted">
                      Winning bidders and sellers should coordinate a public meetup within 48 hours of auction close to inspect and complete the deal.
                    </p>
                  </div>
                </li>
              </ol>

              <div className="pt-gutter-sm border-t border-outline-subtle mt-auto">
                <Link to="/auctions" className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-brand-secondary hover:underline">
                  <span>Browse Live Auctions</span>
                  <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                    arrow_forward
                  </span>
                </Link>
              </div>
            </article>

            {/* Item-for-Item Swap Rules */}
            <article className="bg-surface-subtle border border-outline-subtle rounded-lg p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-lg">
              <div className="flex items-center justify-between gap-gutter-md pb-gutter-md border-b border-outline-subtle">
                <div className="flex items-center gap-gutter-sm">
                  <span className="w-10 h-10 rounded-full bg-exchange-soft text-brand-exchange flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      swap_horiz
                    </span>
                  </span>
                  <div>
                    <h2 className="font-display text-headline-md text-on-surface">Item-for-Item Swap Rules</h2>
                    <p className="font-body text-body-md text-on-surface-muted">For cashless bartering</p>
                  </div>
                </div>
                <span className="bg-exchange-soft text-brand-exchange px-gutter-sm py-gutter-xs rounded-full font-label text-label-md">
                  Direct Swap
                </span>
              </div>

              <ol className="flex flex-col gap-gutter-md">
                <li className="flex items-start gap-gutter-sm">
                  <span className="font-mono text-label-md text-brand-exchange bg-exchange-soft px-gutter-sm py-gutter-xs rounded shrink-0">
                    01
                  </span>
                  <div>
                    <h3 className="font-title text-title-md text-on-surface">Accurate Condition Disclosure</h3>
                    <p className="font-body text-body-md text-on-surface-muted">
                      Both parties must clearly disclose cosmetic wear, repairs, battery health, and included accessories before meeting.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-gutter-sm">
                  <span className="font-mono text-label-md text-brand-exchange bg-exchange-soft px-gutter-sm py-gutter-xs rounded shrink-0">
                    02
                  </span>
                  <div>
                    <h3 className="font-title text-title-md text-on-surface">Fair Value &amp; Optional Top-Up</h3>
                    <p className="font-body text-body-md text-on-surface-muted">
                      Swaps may be direct 1-for-1 or include a small mutually agreed balance settled in person after inspection.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-gutter-sm">
                  <span className="font-mono text-label-md text-brand-exchange bg-exchange-soft px-gutter-sm py-gutter-xs rounded shrink-0">
                    03
                  </span>
                  <div>
                    <h3 className="font-title text-title-md text-on-surface">Side-by-Side Public Testing</h3>
                    <p className="font-body text-body-md text-on-surface-muted">
                      Always test both items in person at a well-lit public location—never ship items blind or send advance deposits.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-gutter-sm">
                  <span className="font-mono text-label-md text-brand-exchange bg-exchange-soft px-gutter-sm py-gutter-xs rounded shrink-0">
                    04
                  </span>
                  <div>
                    <h3 className="font-title text-title-md text-on-surface">Mutual Finality on Handover</h3>
                    <p className="font-body text-body-md text-on-surface-muted">
                      Once both members have inspected each other&apos;s items and agreed to swap, the exchange is considered final.
                    </p>
                  </div>
                </li>
              </ol>

              <div className="pt-gutter-sm border-t border-outline-subtle mt-auto">
                <Link to="/exchange" className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-brand-exchange hover:underline">
                  <span>Explore Item Exchange</span>
                  <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                    arrow_forward
                  </span>
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 4. Prohibited Items & Conduct */}
      <section className="bg-surface-subtle border-b border-outline-subtle">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg py-section">
          <div className="max-w-2xl mb-gutter-xl">
            <h2 className="font-display text-headline-lg text-on-surface mb-gutter-xs">
              What Is Strictly Prohibited
            </h2>
            <p className="font-body text-body-md text-on-surface-muted">
              Listings or accounts violating these standards are removed immediately to protect the community.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            <div className="bg-surface border border-outline-subtle rounded-lg p-gutter-lg flex flex-col gap-gutter-xs">
              <span className="material-symbols-outlined text-title-lg text-brand-danger-dark" aria-hidden="true">
                block
              </span>
              <h3 className="font-title text-title-md text-on-surface">Counterfeit or Stolen Goods</h3>
              <p className="font-body text-body-md text-on-surface-muted">
                Replica items, stolen electronics, or restricted goods are strictly banned across all modes.
              </p>
            </div>
            <div className="bg-surface border border-outline-subtle rounded-lg p-gutter-lg flex flex-col gap-gutter-xs">
              <span className="material-symbols-outlined text-title-lg text-brand-danger-dark" aria-hidden="true">
                hide_image
              </span>
              <h3 className="font-title text-title-md text-on-surface">Misleading Photos or Specs</h3>
              <p className="font-body text-body-md text-on-surface-muted">
                Always use real photos of the actual item—stock images hiding damage or missing parts are not allowed.
              </p>
            </div>
            <div className="bg-surface border border-outline-subtle rounded-lg p-gutter-lg flex flex-col gap-gutter-xs">
              <span className="material-symbols-outlined text-title-lg text-brand-danger-dark" aria-hidden="true">
                payments
              </span>
              <h3 className="font-title text-title-md text-on-surface">Advance Payment Demands</h3>
              <p className="font-body text-body-md text-on-surface-muted">
                Requesting booking advances or shipping fees before an in-person inspection is grounds for suspension.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Report & Support Strip */}
      <section className="bg-surface">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg py-gutter-xl">
          <div className="bg-primary-soft/50 border border-outline-subtle rounded-lg p-gutter-lg sm:p-gutter-xl flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-lg">
            <div className="max-w-2xl flex flex-col gap-gutter-xs">
              <h2 className="font-display text-headline-md text-on-surface">
                Need to Report a Listing or Rule Violation?
              </h2>
              <p className="font-body text-body-md text-on-surface-muted">
                Our Kolkata support desk reviews flagged auctions and swap disputes promptly. Reach us Monday to Saturday, 9:30 AM – 6:30 PM IST.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-gutter-sm shrink-0">
              <a
                href="tel:+913340001234"
                className="inline-flex items-center gap-gutter-xs bg-brand-primary-dark hover:bg-brand-primary text-on-brand px-gutter-md py-gutter-sm rounded-[8px] font-label text-label-lg transition-colors"
              >
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  call
                </span>
                <span>+91 33 4000 1234</span>
              </a>
              <a
                href="mailto:support@cashlessbazar.com"
                className="inline-flex items-center gap-gutter-xs bg-surface border border-outline-subtle hover:border-brand-secondary text-on-surface px-gutter-md py-gutter-sm rounded-[8px] font-label text-label-lg transition-colors"
              >
                <span className="material-symbols-outlined text-label-lg text-brand-secondary" aria-hidden="true">
                  mail
                </span>
                <span>support@cashlessbazar.com</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export function SafetyTipsPage() {
  return (
    <div>
      {/* 2. Hero Header */}
      <section className="bg-surface-subtle border-b border-outline-subtle">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg py-gutter-xl lg:py-section">
          <nav aria-label="Breadcrumb" className="flex items-center gap-gutter-xs text-label-md font-label text-on-surface-muted mb-gutter-lg">
            <Link to="/" className="hover:text-brand-primary-dark transition-colors">
              Home
            </Link>
            <span className="material-symbols-outlined text-label-md" aria-hidden="true">
              chevron_right
            </span>
            <span className="text-on-surface">Safety Tips</span>
          </nav>

          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <div className="inline-flex items-center gap-gutter-xs self-start bg-primary-soft text-brand-primary-dark px-gutter-sm py-gutter-xs rounded-full border border-outline-subtle">
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                verified_user
              </span>
              <span className="font-label text-label-md">Trust &amp; Protection</span>
            </div>

            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
              Stay Safe on CashlessBazar
            </h1>

            <p className="font-body text-body-lg text-on-surface-muted max-w-prose text-pretty">
              Practical guidelines for safe local meetups, thorough item inspections, fair exchanges, and avoiding payment scams.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Four Golden Safety Rules */}
      <section className="py-section">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg">
          <div className="max-w-2xl mb-gutter-xl">
            <h2 className="font-headline text-headline-lg text-on-surface mb-gutter-xs">
              4 Golden Rules for Every Deal
            </h2>
            <p className="font-body text-body-md text-on-surface-muted">
              Whether you are buying, swapping, or picking up an auction win, following these four habits keeps every local transaction safe.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
            <article className="bg-surface border border-outline-subtle rounded-lg p-gutter-xl flex flex-col gap-gutter-sm h-full">
              <div className="w-11 h-11 rounded-lg bg-primary-soft text-brand-primary-dark flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  location_on
                </span>
              </div>
              <h3 className="font-title text-title-lg text-on-surface mt-gutter-xs">
                Meet in Busy Public Places
              </h3>
              <p className="font-body text-body-md text-on-surface-muted text-pretty">
                Always arrange meetups at well-lit public spots such as metro stations, shopping malls, or our Kolkata Marketplace Hub during daytime hours. Avoid secluded streets or late-night handoffs.
              </p>
            </article>

            <article className="bg-surface border border-outline-subtle rounded-lg p-gutter-xl flex flex-col gap-gutter-sm h-full">
              <div className="w-11 h-11 rounded-lg bg-secondary-soft text-brand-secondary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  fact_check
                </span>
              </div>
              <h3 className="font-title text-title-lg text-on-surface mt-gutter-xs">
                Inspect Before You Pay or Swap
              </h3>
              <p className="font-body text-body-md text-on-surface-muted text-pretty">
                Test cameras, phones, audio gear, and appliances in person. Verify IMEI or serial numbers, check original invoices if claimed, and confirm both items match their listing photos.
              </p>
            </article>

            <article className="bg-surface border border-outline-subtle rounded-lg p-gutter-xl flex flex-col gap-gutter-sm h-full">
              <div className="w-11 h-11 rounded-lg bg-danger-soft text-brand-danger-dark flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  payments
                </span>
              </div>
              <h3 className="font-title text-title-lg text-on-surface mt-gutter-xs">
                Never Send Advance Deposits
              </h3>
              <p className="font-body text-body-md text-on-surface-muted text-pretty">
                Do not transfer booking tokens, courier fees, or advance UPI payments before inspecting the item. Remember: you never need to enter a UPI PIN or scan a QR code to receive money.
              </p>
            </article>

            <article className="bg-surface border border-outline-subtle rounded-lg p-gutter-xl flex flex-col gap-gutter-sm h-full">
              <div className="w-11 h-11 rounded-lg bg-exchange-soft text-brand-exchange flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  verified
                </span>
              </div>
              <h3 className="font-title text-title-lg text-on-surface mt-gutter-xs">
                Prefer Verified Profiles &amp; Clear Records
              </h3>
              <p className="font-body text-body-md text-on-surface-muted text-pretty">
                Look for the Verified badge, keep agreed prices or swap terms written in chat, and bring a friend along for high-value electronics or vehicle meetups.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* 4. Mode-Specific Checklists */}
      <section className="bg-surface-subtle border-y border-outline-subtle py-section">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg">
          <div className="max-w-2xl mb-gutter-xl">
            <h2 className="font-headline text-headline-lg text-on-surface mb-gutter-xs">
              Mode-Specific Safety Checklists
            </h2>
            <p className="font-body text-body-md text-on-surface-muted">
              Tailored checks for fixed-price deals, item-for-item exchanges, and live auctions.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {/* Buy & Sell */}
            <article className="bg-surface border border-outline-subtle rounded-lg p-gutter-xl flex flex-col gap-gutter-md h-full">
              <div className="inline-flex items-center gap-gutter-xs self-start bg-primary-soft text-brand-primary-dark px-gutter-sm py-gutter-xs rounded-full font-label text-label-md">
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  sell
                </span>
                <span>Buy &amp; Sell</span>
              </div>
              <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-on-surface-muted">
                <li className="flex items-start gap-gutter-xs">
                  <span className="material-symbols-outlined text-label-lg text-brand-primary-dark mt-0.5 shrink-0" aria-hidden="true">
                    check_circle
                  </span>
                  <span>Verify battery health, ports, and factory reset status on phones and laptops.</span>
                </li>
                <li className="flex items-start gap-gutter-xs">
                  <span className="material-symbols-outlined text-label-lg text-brand-primary-dark mt-0.5 shrink-0" aria-hidden="true">
                    check_circle
                  </span>
                  <span>Confirm UPI payment reflection in your own bank app, not just a screenshot.</span>
                </li>
                <li className="flex items-start gap-gutter-xs">
                  <span className="material-symbols-outlined text-label-lg text-brand-primary-dark mt-0.5 shrink-0" aria-hidden="true">
                    check_circle
                  </span>
                  <span>Walk away if a seller pressures you with &ldquo;another buyer is waiting.&rdquo;</span>
                </li>
              </ul>
            </article>

            {/* Exchange */}
            <article className="bg-surface border border-outline-subtle rounded-lg p-gutter-xl flex flex-col gap-gutter-md h-full">
              <div className="inline-flex items-center gap-gutter-xs self-start bg-exchange-soft text-brand-exchange px-gutter-sm py-gutter-xs rounded-full font-label text-label-md">
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  swap_horiz
                </span>
                <span>Item Exchange</span>
              </div>
              <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-on-surface-muted">
                <li className="flex items-start gap-gutter-xs">
                  <span className="material-symbols-outlined text-label-lg text-brand-exchange mt-0.5 shrink-0" aria-hidden="true">
                    check_circle
                  </span>
                  <span>Agree on any cash top-up difference clearly before traveling to the meetup.</span>
                </li>
                <li className="flex items-start gap-gutter-xs">
                  <span className="material-symbols-outlined text-label-lg text-brand-exchange mt-0.5 shrink-0" aria-hidden="true">
                    check_circle
                  </span>
                  <span>Inspect both items simultaneously at the table before handing over accessories.</span>
                </li>
                <li className="flex items-start gap-gutter-xs">
                  <span className="material-symbols-outlined text-label-lg text-brand-exchange mt-0.5 shrink-0" aria-hidden="true">
                    check_circle
                  </span>
                  <span>Include original chargers, boxes, or bills as promised in the swap offer.</span>
                </li>
              </ul>
            </article>

            {/* Auctions */}
            <article className="bg-surface border border-outline-subtle rounded-lg p-gutter-xl flex flex-col gap-gutter-md h-full">
              <div className="inline-flex items-center gap-gutter-xs self-start bg-secondary-soft text-brand-secondary px-gutter-sm py-gutter-xs rounded-full font-label text-label-md">
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  gavel
                </span>
                <span>Live Auctions</span>
              </div>
              <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-on-surface-muted">
                <li className="flex items-start gap-gutter-xs">
                  <span className="material-symbols-outlined text-label-lg text-brand-secondary mt-0.5 shrink-0" aria-hidden="true">
                    check_circle
                  </span>
                  <span>Read the condition notes and reserve status carefully before placing a bid.</span>
                </li>
                <li className="flex items-start gap-gutter-xs">
                  <span className="material-symbols-outlined text-label-lg text-brand-secondary mt-0.5 shrink-0" aria-hidden="true">
                    check_circle
                  </span>
                  <span>Complete winner pickup within 48 hours of auction close at a public spot.</span>
                </li>
                <li className="flex items-start gap-gutter-xs">
                  <span className="material-symbols-outlined text-label-lg text-brand-secondary mt-0.5 shrink-0" aria-hidden="true">
                    check_circle
                  </span>
                  <span>Report shill bidding or off-platform side deals immediately to support.</span>
                </li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* 5. Report Suspicious Activity Strip */}
      <section className="py-section">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg">
          <div className="bg-danger-soft border border-brand-danger/30 rounded-lg p-gutter-xl flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-lg">
            <div className="flex items-start gap-gutter-md max-w-2xl">
              <span className="material-symbols-outlined text-headline-md text-brand-danger-dark shrink-0" aria-hidden="true">
                report
              </span>
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-headline-md text-on-surface">
                  Spotted a Suspicious Listing or Scam Attempt?
                </h2>
                <p className="font-body text-body-md text-on-surface-muted text-pretty">
                  Do not engage further. Take a screenshot of the listing or message and report it to our Kolkata Trust &amp; Safety team right away.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-sm shrink-0">
              <Link
                to="/contact-us"
                className="inline-flex items-center gap-gutter-xs bg-brand-danger-dark hover:bg-brand-danger text-on-brand px-gutter-lg py-gutter-sm rounded-[8px] font-label text-label-lg transition-colors"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  support_agent
                </span>
                <span>Report to Support</span>
              </Link>
              <Link
                to="/auction-swap-rules"
                className="inline-flex items-center gap-gutter-xs bg-surface hover:bg-surface-subtle border border-outline-subtle text-on-surface px-gutter-lg py-gutter-sm rounded-[8px] font-label text-label-lg transition-colors"
              >
                <span>View Rules</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export function ContactUsPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [topic, setTopic] = useState('general')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !message.trim()) {
      toast.error('Please fill in all fields')
      return
    }
    setSubmitted(true)
    toast.success('Message received! Our support team will reply within 24 hours.')
    setName('')
    setEmail('')
    setTopic('general')
    setMessage('')
  }

  return (
    <div>
      {/* 2. Hero Header */}
      <section className="bg-surface-subtle border-b border-outline-subtle">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg py-gutter-xl lg:py-section">
          <nav aria-label="Breadcrumb" className="flex items-center gap-gutter-xs text-label-md font-label text-on-surface-muted mb-gutter-lg">
            <Link to="/" className="hover:text-brand-primary-dark transition-colors">
              Home
            </Link>
            <span className="material-symbols-outlined text-label-md" aria-hidden="true">
              chevron_right
            </span>
            <span className="text-on-surface">Contact Us</span>
          </nav>

          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <div className="inline-flex items-center gap-gutter-xs self-start bg-primary-soft text-brand-primary-dark px-gutter-sm py-gutter-xs rounded-full border border-outline-subtle">
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                support_agent
              </span>
              <span className="font-label text-label-md">Customer Support</span>
            </div>

            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
              Get in Touch with the CashlessBazar Team
            </h1>

            <p className="font-body text-body-lg text-on-surface-muted">
              Have a question about a listing, live auction, item-for-item swap, or account verification? Reach out directly by phone, email, or the support form below.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Contact Details & Message Form */}
      <section className="bg-surface border-b border-outline-subtle">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg py-section">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            {/* Left: Direct Contact Cards */}
            <div className="lg:col-span-5 flex flex-col gap-gutter-md">
              <a
                href="tel:+913340001234"
                className="group bg-surface-subtle border border-outline-subtle hover:border-brand-primary rounded-lg p-gutter-lg flex items-start gap-gutter-md transition-colors"
              >
                <span className="w-11 h-11 rounded-full bg-primary-soft text-brand-primary-dark flex items-center justify-center shrink-0 transition-transform group-hover:scale-105">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    call
                  </span>
                </span>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-on-surface-muted">Phone Support</span>
                  <span className="font-title text-title-lg text-on-surface group-hover:text-brand-primary-dark transition-colors">
                    +91 33 4000 1234
                  </span>
                  <span className="font-body text-body-md text-on-surface-muted">
                    Monday – Saturday, 9:30 AM – 6:30 PM IST
                  </span>
                </div>
              </a>

              <a
                href="mailto:support@cashlessbazar.com"
                className="group bg-surface-subtle border border-outline-subtle hover:border-brand-secondary rounded-lg p-gutter-lg flex items-start gap-gutter-md transition-colors"
              >
                <span className="w-11 h-11 rounded-full bg-secondary-soft text-brand-secondary flex items-center justify-center shrink-0 transition-transform group-hover:scale-105">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    mail
                  </span>
                </span>
                <div className="flex flex-col gap-gutter-xs min-w-0">
                  <span className="font-label text-label-md text-on-surface-muted">Email Desk</span>
                  <span className="font-title text-title-lg text-on-surface group-hover:text-brand-secondary transition-colors break-all">
                    support@cashlessbazar.com
                  </span>
                  <span className="font-body text-body-md text-on-surface-muted">
                    Typical response within 24 business hours
                  </span>
                </div>
              </a>

              <div className="bg-surface-subtle border border-outline-subtle rounded-lg p-gutter-lg flex items-start gap-gutter-md">
                <span className="w-11 h-11 rounded-full bg-exchange-soft text-brand-exchange flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    location_on
                  </span>
                </span>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-on-surface-muted">Kolkata Office</span>
                  <span className="font-title text-title-md text-on-surface">CashlessBazar Marketplace Hub</span>
                  <span className="font-body text-body-md text-on-surface-muted">
                    P-24B C.I.T. Road, Scheme VIM,
                    <br />
                    1st Floor, Kolkata, West Bengal 700054
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Interactive Support Form */}
            <div className="lg:col-span-7 bg-surface-subtle border border-outline-subtle rounded-lg p-gutter-lg sm:p-gutter-xl">
              <h2 className="font-display text-headline-md text-on-surface mb-gutter-xs">Send Us a Message</h2>
              <p className="font-body text-body-md text-on-surface-muted mb-gutter-lg">
                Fill out the form below and our support team will get back to you shortly.
              </p>

              {submitted ? (
                <div
                  className="mb-gutter-lg bg-primary-soft border border-brand-primary/30 text-brand-primary-dark rounded-lg p-gutter-md flex items-start gap-gutter-sm"
                  role="status"
                >
                  <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
                    check_circle
                  </span>
                  <div>
                    <p className="font-title text-title-md">Message Received!</p>
                    <p className="font-body text-body-md">
                      Thank you for contacting CashlessBazar. Our Kolkata support team will reply within 24 hours.
                    </p>
                  </div>
                </div>
              ) : null}

              <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <label htmlFor="contact-name" className="font-label text-label-md text-on-surface">
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Anirban Sen"
                      className="w-full bg-surface border border-outline-subtle rounded-[8px] px-gutter-md py-gutter-sm font-body text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-brand-primary focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <label htmlFor="contact-email" className="font-label text-label-md text-on-surface">
                      Email or Phone
                    </label>
                    <input
                      id="contact-email"
                      type="text"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com or +91..."
                      className="w-full bg-surface border border-outline-subtle rounded-[8px] px-gutter-md py-gutter-sm font-body text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-brand-primary focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="contact-topic" className="font-label text-label-md text-on-surface">
                    Topic
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full bg-surface border border-outline-subtle rounded-[8px] px-gutter-md pr-8 py-gutter-sm font-body text-body-md text-on-surface focus:border-brand-primary focus:outline-none"
                  >
                    <option value="general">General Inquiry</option>
                    <option value="listing">Listing &amp; Account Help</option>
                    <option value="auction">Live Auction &amp; Bid Support</option>
                    <option value="swap">Item Exchange &amp; Swap Question</option>
                    <option value="report">Report a Listing or Rule Violation</option>
                  </select>
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="contact-message" className="font-label text-label-md text-on-surface">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us how we can help..."
                    className="w-full bg-surface border border-outline-subtle rounded-[8px] px-gutter-md py-gutter-sm font-body text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-brand-primary focus:outline-none"
                  />
                </div>

                <div className="pt-gutter-xs">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-gutter-xs bg-brand-primary-dark hover:bg-brand-primary text-on-brand px-gutter-lg py-gutter-sm rounded-[8px] font-label text-label-lg transition-colors"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      send
                    </span>
                    <span>Send Message</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Kolkata Office Map Section */}
      <section className="bg-surface-subtle border-b border-outline-subtle" aria-labelledby="office-map-heading">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg py-section">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-lg">
            <div>
              <span className="font-label text-label-md text-brand-primary-dark uppercase tracking-wider">
                Visit Our Hub
              </span>
              <h2 id="office-map-heading" className="font-display text-headline-lg text-on-surface mt-gutter-xs">
                Find Us in Kolkata
              </h2>
              <p className="font-body text-body-md text-on-surface-muted mt-gutter-xs">
                P-24B C.I.T. Road, Scheme VIM, 1st Floor, Kolkata, West Bengal 700054 (Near Phoolbagan Metro)
              </p>
            </div>
            <a
              href="https://www.google.com/maps/search/?api=1&query=P-24B+CIT+Road+Scheme+VIM+Kolkata+700054"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-gutter-xs self-start md:self-auto bg-surface border border-outline-subtle hover:border-brand-primary text-on-surface hover:text-brand-primary-dark px-gutter-md py-gutter-sm rounded-[8px] font-label text-label-lg transition-colors shrink-0"
            >
              <span className="material-symbols-outlined text-title-md text-brand-primary-dark" aria-hidden="true">
                directions
              </span>
              <span>Open in Google Maps</span>
            </a>
          </div>

          <div className="bg-surface border border-outline-subtle rounded-lg overflow-hidden shadow-sm">
            <div className="w-full h-80 sm:h-96 bg-surface-muted overflow-hidden">
              <img
                src="/assets/images/item-12.png"
                alt="Map showing CashlessBazar Hub on C.I.T. Road, Scheme VIM near Phoolbagan Metro, Kolkata"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-gutter-md sm:px-gutter-lg bg-surface border-t border-outline-subtle flex flex-wrap items-center justify-between gap-gutter-md">
              <div className="flex items-center gap-gutter-sm text-body-md font-body text-on-surface">
                <span className="material-symbols-outlined text-title-md text-brand-exchange" aria-hidden="true">
                  location_on
                </span>
                <span>CashlessBazar Marketplace Hub — Scheme VIM, Kolkata 700054</span>
              </div>
              <div className="flex items-center gap-gutter-md text-body-md font-body text-on-surface-muted">
                <span className="inline-flex items-center gap-gutter-xs">
                  <span className="material-symbols-outlined text-label-lg text-brand-primary-dark" aria-hidden="true">
                    schedule
                  </span>
                  <span>Mon–Sat: 9:30 AM – 6:30 PM</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Helpful Links Before You Write */}
      <section className="bg-surface">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg py-gutter-xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
            <Link
              to="/how-it-works"
              className="bg-surface-subtle border border-outline-subtle hover:border-brand-primary rounded-lg p-gutter-lg flex items-center justify-between gap-gutter-md transition-colors"
            >
              <div className="flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-title-lg text-brand-primary-dark" aria-hidden="true">
                  swap_horiz
                </span>
                <div>
                  <h3 className="font-title text-title-md text-on-surface">How It Works</h3>
                  <p className="font-body text-body-md text-on-surface-muted">
                    Step-by-step buying, swapping &amp; bidding
                  </p>
                </div>
              </div>
              <span className="material-symbols-outlined text-title-md text-on-surface-muted" aria-hidden="true">
                arrow_forward
              </span>
            </Link>

            <Link
              to="/auction-swap-rules"
              className="bg-surface-subtle border border-outline-subtle hover:border-brand-secondary rounded-lg p-gutter-lg flex items-center justify-between gap-gutter-md transition-colors"
            >
              <div className="flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-title-lg text-brand-secondary" aria-hidden="true">
                  gavel
                </span>
                <div>
                  <h3 className="font-title text-title-md text-on-surface">Auction &amp; Swap Rules</h3>
                  <p className="font-body text-body-md text-on-surface-muted">
                    Guidelines for fair bidding &amp; bartering
                  </p>
                </div>
              </div>
              <span className="material-symbols-outlined text-title-md text-on-surface-muted" aria-hidden="true">
                arrow_forward
              </span>
            </Link>

            <Link
              to="/about-us"
              className="bg-surface-subtle border border-outline-subtle hover:border-brand-exchange rounded-lg p-gutter-lg flex items-center justify-between gap-gutter-md transition-colors"
            >
              <div className="flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-title-lg text-brand-exchange" aria-hidden="true">
                  info
                </span>
                <div>
                  <h3 className="font-title text-title-md text-on-surface">About CashlessBazar</h3>
                  <p className="font-body text-body-md text-on-surface-muted">
                    Our story, mission &amp; Kolkata hub
                  </p>
                </div>
              </div>
              <span className="material-symbols-outlined text-title-md text-on-surface-muted" aria-hidden="true">
                arrow_forward
              </span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

const FAQ_TOPIC_FILTERS = [
  { key: 'all', label: 'All Topics' },
  { key: 'buy-sell', label: 'Buy & Sell' },
  { key: 'exchange', label: 'Exchange' },
  { key: 'auctions', label: 'Live Auctions' },
  { key: 'safety', label: 'Safety & Returns' },
]

const FAQ_GROUPS = [
  {
    key: 'buy-sell',
    title: 'Buying & Selling',
    icon: 'sell',
    iconBoxClass: 'bg-primary-soft text-brand-primary-dark',
    items: [
      {
        id: 'faq-1',
        q: 'Is posting an ad on CashlessBazar free?',
        a: 'Yes! Posting standard Buy & Sell or Exchange listings is completely free. Optional featured boosts for higher visibility always show their fee clearly before you confirm.',
      },
      {
        id: 'faq-2',
        q: 'How do I close a Buy & Sell deal safely?',
        a: 'Agree on the price in chat, meet at a busy public location during daytime hours, inspect and test the item thoroughly, and pay via cash or UPI only after you are satisfied.',
      },
      {
        id: 'faq-3',
        q: 'Can I edit or pause my listing after publishing?',
        a: 'Yes, open My Listings anytime to update your price, swap preferences, photos, or mark an item as sold.',
        linkText: 'My Listings',
        linkTo: '/account/listings',
        linkClass: 'text-brand-primary-dark underline hover:text-brand-secondary',
      },
    ],
  },
  {
    key: 'exchange',
    title: 'Item-for-Item Exchange',
    icon: 'swap_horiz',
    iconBoxClass: 'bg-exchange-soft text-brand-exchange',
    items: [
      {
        id: 'faq-4',
        q: 'How does CashlessBazar Exchange work?',
        a: 'List what you have and what you are looking for. Interested members propose an item from their inventory, and once both sides accept, you meet to inspect both items and swap on the spot.',
      },
      {
        id: 'faq-5',
        q: 'Can I add a cash top-up if our items differ in value?',
        a: 'Yes! Hybrid swaps are common. You can agree on a cash or UPI balance in chat before meeting so both sides feel the trade is fair.',
      },
      {
        id: 'faq-6',
        q: "What if the other item doesn't match its photos at meetup?",
        a: 'You are never obligated to complete a swap if the item has undisclosed damage or missing parts. Simply decline the handoff and report misleading listings to our Trust & Safety team.',
      },
    ],
  },
  {
    key: 'auctions',
    title: 'Live Auctions',
    icon: 'gavel',
    iconBoxClass: 'bg-secondary-soft text-brand-secondary',
    items: [
      {
        id: 'faq-7',
        q: 'What happens when someone bids in the last 2 minutes?',
        a: 'Our anti-sniping rule automatically extends the auction timer by 2 minutes whenever a valid bid arrives in the final 120 seconds, giving everyone a fair chance to respond.',
      },
      {
        id: 'faq-8',
        q: 'Are auction bids binding if I win?',
        a: 'Yes. Winning bidders have 24 hours to confirm pickup or verified delivery. Repeatedly backing out of winning bids can result in temporary bidding restrictions.',
      },
      {
        id: 'faq-9',
        q: 'Where can I track my active bids and swap offers?',
        a: 'Visit My Bids & Exchanges to monitor live auction standings, outbid alerts, and pending swap requests in one place.',
        linkText: 'My Bids & Exchanges',
        linkTo: '/account/bids',
        linkClass: 'text-brand-secondary underline hover:text-brand-primary-dark',
      },
    ],
  },
  {
    key: 'safety',
    title: 'Safety, Privacy & Returns',
    icon: 'verified_user',
    iconBoxClass: 'bg-primary-soft text-brand-primary-dark',
    items: [
      {
        id: 'faq-10',
        q: 'Should I ever pay an advance token or courier fee?',
        a: 'No. Never send booking deposits, UPI PINs, or QR scans before inspecting an item in person. Read our Safety Tips for full scam-prevention checklists.',
        linkText: 'Safety Tips',
        linkTo: '/safety-tips',
        linkClass: 'text-brand-primary-dark underline hover:text-brand-secondary',
      },
      {
        id: 'faq-11',
        q: 'What is the return policy for verified or auction orders?',
        a: 'Items shipped via verified escrow carry a 48-hour return claim window if damaged in transit or materially different from the listing. Full details are in our Returns & Dispute Policy.',
        linkText: 'Returns & Dispute Policy',
        linkTo: '/privacy-policy#returns-and-disputes',
        linkClass: 'text-brand-exchange underline hover:text-brand-secondary',
      },
    ],
  },
]

export function FaqsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [topicFilter, setTopicFilter] = useState('all')
  const [openId, setOpenId] = useState('faq-1')

  const qLower = searchQuery.trim().toLowerCase()

  const visibleGroups = FAQ_GROUPS.filter(
    (g) => topicFilter === 'all' || g.key === topicFilter,
  )
    .map((group) => ({
      ...group,
      items: group.items.filter(
        (item) =>
          !qLower ||
          item.q.toLowerCase().includes(qLower) ||
          item.a.toLowerCase().includes(qLower),
      ),
    }))
    .filter((group) => group.items.length > 0)

  return (
    <div>
      {/* 2. Hero Header with FAQ Search & Topic Filters */}
      <section className="bg-surface-subtle border-b border-outline-subtle">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg py-gutter-xl lg:py-section">
          <nav aria-label="Breadcrumb" className="flex items-center gap-gutter-xs text-label-md font-label text-on-surface-muted mb-gutter-lg">
            <Link to="/" className="hover:text-brand-primary-dark transition-colors">
              Home
            </Link>
            <span className="material-symbols-outlined text-label-md" aria-hidden="true">
              chevron_right
            </span>
            <span className="text-on-surface">FAQs</span>
          </nav>

          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <div className="inline-flex items-center gap-gutter-xs self-start bg-exchange-soft text-brand-exchange px-gutter-sm py-gutter-xs rounded-full border border-outline-subtle">
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                quiz
              </span>
              <span className="font-label text-label-md">Answers &amp; Quick Help</span>
            </div>

            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
              Frequently Asked Questions
            </h1>

            <p className="font-body text-body-lg text-on-surface-muted max-w-prose text-pretty">
              Quick answers on posting ads, proposing item-for-item exchanges, bidding in live auctions, and staying safe on CashlessBazar.
            </p>

            {/* Search & Topic Filter Bar */}
            <div className="flex flex-col gap-gutter-sm pt-gutter-xs">
              <div className="flex items-center gap-gutter-sm bg-surface border border-outline-subtle rounded-lg px-gutter-md py-gutter-sm focus-within:border-brand-exchange transition-colors">
                <span className="material-symbols-outlined text-title-md text-on-surface-muted" aria-hidden="true">
                  search
                </span>
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  aria-label="Filter FAQs by keyword"
                  placeholder="Search questions (e.g. auction, swap, refund, meetup)..."
                  className="w-full bg-transparent border-0 p-0 font-body text-body-md text-on-surface placeholder:text-on-surface-muted focus:outline-none focus:ring-0"
                />
              </div>

              <div className="flex flex-wrap items-center gap-gutter-xs" role="group" aria-label="Filter FAQs by topic">
                {FAQ_TOPIC_FILTERS.map((filter) => {
                  const active = topicFilter === filter.key
                  return (
                    <button
                      key={filter.key}
                      type="button"
                      onClick={() => setTopicFilter(filter.key)}
                      className={
                        active
                          ? 'px-gutter-md py-1.5 rounded-full font-label text-label-md bg-brand-exchange text-on-brand border border-brand-exchange transition-colors'
                          : 'px-gutter-md py-1.5 rounded-full font-label text-label-md bg-surface text-on-surface border border-outline-subtle hover:border-brand-exchange transition-colors'
                      }
                    >
                      {filter.label}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FAQ Categories & Accordions */}
      <section className="py-section">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg flex flex-col gap-gutter-xl">
          {visibleGroups.length === 0 ? (
            <div className="bg-surface-subtle border border-outline-subtle rounded-lg p-gutter-xl text-center flex flex-col items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-headline-lg text-on-surface-muted" aria-hidden="true">
                search_off
              </span>
              <h3 className="font-title text-title-lg text-on-surface">No matching questions found</h3>
              <p className="font-body text-body-md text-on-surface-muted max-w-md">
                Try a different keyword or reach out to our Kolkata support team directly.
              </p>
            </div>
          ) : (
            visibleGroups.map((group) => (
              <div key={group.key} className="flex flex-col gap-gutter-md">
                <div className="flex items-center gap-gutter-sm">
                  <span className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${group.iconBoxClass}`}>
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      {group.icon}
                    </span>
                  </span>
                  <h2 className="font-headline text-headline-md text-on-surface">{group.title}</h2>
                </div>

                <div className="flex flex-col gap-gutter-sm">
                  {group.items.map((item) => {
                    const isOpen = openId === item.id
                    return (
                      <div
                        key={item.id}
                        className={`faq-item ${isOpen ? 'is-open' : ''} bg-surface border border-outline-subtle rounded-lg transition-colors`}
                      >
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => setOpenId(isOpen ? '' : item.id)}
                          className="w-full flex items-center justify-between gap-gutter-md p-gutter-lg text-left font-title text-title-md text-on-surface cursor-pointer rounded-lg"
                        >
                          <span>{item.q}</span>
                          <span
                            className="material-symbols-outlined text-title-md text-on-surface-muted faq-chevron transition-transform duration-300 ease-out shrink-0"
                            aria-hidden="true"
                          >
                            expand_more
                          </span>
                        </button>
                        <div className="faq-panel">
                          <div className="faq-panel-inner">
                            <p className="font-body text-body-md text-on-surface-muted px-gutter-lg pb-gutter-lg pt-gutter-sm border-t border-outline-subtle text-pretty">
                              {item.a}{' '}
                              {item.linkText && item.linkTo ? (
                                <Link to={item.linkTo} className={item.linkClass}>
                                  {item.linkText}
                                </Link>
                              ) : null}
                            </p>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      {/* 4. Still Need Help CTA */}
      <section className="bg-surface-subtle border-t border-outline-subtle py-section">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg">
          <div className="bg-surface border border-outline-subtle rounded-lg p-gutter-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs max-w-xl">
              <h2 className="font-headline text-headline-md text-on-surface">Still have a question?</h2>
              <p className="font-body text-body-md text-on-surface-muted text-pretty">
                Our Kolkata support desk responds within 24–48 business hours for account, auction, or dispute inquiries.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-gutter-sm shrink-0">
              <Link
                to="/contact-us"
                className="inline-flex items-center justify-center gap-gutter-xs bg-brand-primary-dark hover:bg-brand-primary text-on-brand px-gutter-lg py-gutter-sm rounded-[8px] font-label text-label-lg transition-colors"
              >
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  support_agent
                </span>
                <span>Contact Us</span>
              </Link>
              <Link
                to="/safety-tips"
                className="inline-flex items-center justify-center gap-gutter-xs bg-surface-subtle hover:bg-primary-soft text-on-surface border border-outline-subtle px-gutter-lg py-gutter-sm rounded-[8px] font-label text-label-lg transition-colors"
              >
                <span className="material-symbols-outlined text-label-lg text-brand-primary-dark" aria-hidden="true">
                  verified_user
                </span>
                <span>Safety Tips</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

const HELP_TOPICS = [
  {
    key: 'account-listings',
    title: 'Account & Listings',
    desc: 'Create listings, update prices, refresh photos, or pause ads when an item is reserved.',
    icon: 'inventory_2',
    iconBox: 'bg-primary-soft text-brand-primary-dark',
    primaryLink: { label: 'Manage My Listings', to: '/account/listings', color: 'text-brand-primary-dark' },
    secondaryLink: { label: 'How to get listings approved', href: '#guide-post-ad', hover: 'hover:text-brand-primary-dark' },
  },
  {
    key: 'buying-meetups',
    title: 'Buying & Meetups',
    desc: 'Negotiate in chat, inspect electronics or bikes in person, and pay safely on handoff.',
    icon: 'sell',
    iconBox: 'bg-primary-soft text-brand-primary-dark',
    primaryLink: { label: 'Browse Buy & Sell', to: '/buy-sell', color: 'text-brand-primary-dark' },
    secondaryLink: { label: 'Check Saved Items', to: '/account/wishlist', hover: 'hover:text-brand-primary-dark' },
  },
  {
    key: 'exchange',
    title: 'Item-for-Item Exchange',
    desc: 'Propose direct swaps, agree on cash top-ups, and handle mismatched item inspections.',
    icon: 'swap_horiz',
    iconBox: 'bg-exchange-soft text-brand-exchange',
    primaryLink: { label: 'Explore Exchange Listings', to: '/exchange', color: 'text-brand-exchange' },
    secondaryLink: { label: 'Read Swap Walkthrough', to: '/how-it-works', hover: 'hover:text-brand-exchange' },
  },
  {
    key: 'auctions',
    title: 'Live Auctions & Bids',
    desc: 'Understand minimum increments, 2-minute anti-sniping extensions, and winner pickup windows.',
    icon: 'gavel',
    iconBox: 'bg-secondary-soft text-brand-secondary',
    primaryLink: { label: 'Track My Bids & Exchanges', to: '/account/bids', color: 'text-brand-secondary' },
    secondaryLink: { label: 'Auction & Swap Rules', to: '/auction-swap-rules', hover: 'hover:text-brand-secondary' },
  },
  {
    key: 'returns',
    title: 'Returns & Disputes',
    desc: 'File a 48-hour claim for escrow-shipped orders, submit unboxing photos, and track refunds.',
    icon: 'shield',
    iconBox: 'bg-exchange-soft text-brand-exchange',
    primaryLink: { label: 'Returns & Dispute Policy', to: '/privacy-policy#returns-and-disputes', color: 'text-brand-exchange' },
    secondaryLink: { label: 'Terms & Conditions', to: '/terms-conditions', hover: 'hover:text-brand-exchange' },
  },
  {
    key: 'safety',
    title: 'Trust & Safety',
    desc: 'Avoid advance-fee or QR scams, verify serial numbers, and report suspicious accounts.',
    icon: 'verified_user',
    iconBox: 'bg-secondary-soft text-brand-secondary',
    primaryLink: { label: 'Read Safety Tips', to: '/safety-tips', color: 'text-brand-secondary' },
    secondaryLink: { label: 'Report a Listing or User', href: '#support-ticket-form', hover: 'hover:text-brand-secondary' },
  },
]

const TROUBLESHOOT_GUIDES = [
  {
    id: 'guide-post-ad',
    q: 'My listing is pending review or was paused — how do I fix it?',
    steps: [
      { text: '1. Open ', linkText: 'My Listings', linkTo: '/account/listings', linkClass: 'text-brand-primary-dark underline', after: ' and check the status badge beside your ad.' },
      { text: '2. Make sure at least 2 clear, unedited photos of the actual item are uploaded (stock images are automatically flagged).' },
      { text: '3. Confirm the title and description do not include external phone numbers, links, or restricted items from our ', linkText: 'Rules', linkTo: '/auction-swap-rules', linkClass: 'text-brand-primary-dark underline', after: '.' },
    ],
  },
  {
    id: 'guide-auction-outbid',
    q: 'I won a live auction — how do I complete pickup or escrow?',
    steps: [
      { text: '1. Go to ', linkText: 'My Bids & Exchanges', linkTo: '/account/bids', linkClass: 'text-brand-secondary underline', after: ' within 24 hours of auction close.' },
      { text: '2. Message the seller inside CashlessBazar chat to lock in a daytime public meetup spot or verified escrow dispatch.' },
      { text: '3. Inspect the item before releasing payment; if the seller is unresponsive past 24 hours, raise a ticket below with the auction ID.' },
    ],
  },
  {
    id: 'guide-swap-dispute',
    q: 'How do I file a 48-hour return claim on an escrow order?',
    steps: [
      { text: '1. Keep all original packaging and take clear photos or a short unboxing video showing the defect or transit damage.' },
      { text: '2. Submit the support form below within 48 hours of delivery and choose Returns & Escrow Dispute.' },
      { text: '3. Escrow funds stay frozen while our team reviews both sides and issues return instructions.' },
    ],
  },
  {
    id: 'guide-report-scam',
    q: 'Someone asked me to scan a UPI QR code or pay an advance — what should I do?',
    steps: [
      { text: '1. Stop replying immediately and never enter your UPI PIN to "receive" money or pay a courier booking fee.' },
      { text: '2. Screenshot the chat and note the listing ID, then submit a Trust & Safety Report below.' },
      { text: '3. Review our full ', linkText: 'Safety Tips', linkTo: '/safety-tips', linkClass: 'text-brand-primary-dark underline', after: ' before scheduling your next meetup.' },
    ],
  },
]

export function HelpCenterPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [openGuideId, setOpenGuideId] = useState('guide-post-ad')
  const [ticketTopic, setTicketTopic] = useState('listing')
  const [ticketRef, setTicketRef] = useState('')
  const [ticketEmail, setTicketEmail] = useState('')
  const [ticketMessage, setTicketMessage] = useState('')
  const [ticketSent, setTicketSent] = useState(false)

  const qLower = searchQuery.trim().toLowerCase()
  const filteredTopics = HELP_TOPICS.filter(
    (t) =>
      !qLower ||
      t.title.toLowerCase().includes(qLower) ||
      t.desc.toLowerCase().includes(qLower),
  )

  const handleTicketSubmit = (e) => {
    e.preventDefault()
    if (!ticketEmail.trim() || !ticketMessage.trim()) {
      toast.error('Please enter your email and message')
      return
    }
    setTicketSent(true)
    toast.success('Support request submitted! We will reply within 24–48 hours.')
    setTicketRef('')
    setTicketEmail('')
    setTicketMessage('')
  }

  return (
    <div>
      {/* 2. Hero Header with Help Search */}
      <section className="bg-surface-subtle border-b border-outline-subtle">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg py-gutter-xl lg:py-section">
          <nav aria-label="Breadcrumb" className="flex items-center gap-gutter-xs text-label-md font-label text-on-surface-muted mb-gutter-lg">
            <Link to="/" className="hover:text-brand-primary-dark transition-colors">
              Home
            </Link>
            <span className="material-symbols-outlined text-label-md" aria-hidden="true">
              chevron_right
            </span>
            <span className="text-on-surface">Help Center</span>
          </nav>

          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <div className="inline-flex items-center gap-gutter-xs self-start bg-exchange-soft text-brand-exchange px-gutter-sm py-gutter-xs rounded-full border border-outline-subtle">
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                support_agent
              </span>
              <span className="font-label text-label-md">Support &amp; Troubleshooting</span>
            </div>

            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
              CashlessBazar Help Center
            </h1>

            <p className="font-body text-body-lg text-on-surface-muted max-w-prose text-pretty">
              Find step-by-step guides for listings, exchanges, and live auctions, or send a request directly to our Kolkata support desk.
            </p>

            {/* Help Topic Search */}
            <div className="pt-gutter-xs">
              <div className="flex items-center gap-gutter-sm bg-surface border border-outline-subtle rounded-lg px-gutter-md py-gutter-sm focus-within:border-brand-exchange transition-colors">
                <span className="material-symbols-outlined text-title-md text-on-surface-muted" aria-hidden="true">
                  search
                </span>
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  aria-label="Search help topics and guides"
                  placeholder="Search help topics (e.g. post ad, outbid, escrow return, report user)..."
                  className="w-full bg-transparent border-0 p-0 font-body text-body-md text-on-surface placeholder:text-on-surface-muted focus:outline-none focus:ring-0"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Support Categories Grid */}
      <section className="py-section">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg flex flex-col gap-gutter-lg">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-sm">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-md text-on-surface">Browse by Topic</h2>
              <p className="font-body text-body-md text-on-surface-muted">
                Select a category to jump straight to the right tool or policy.
              </p>
            </div>
            <Link
              to="/faqs"
              className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-brand-exchange hover:underline shrink-0"
            >
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                quiz
              </span>
              <span>View Quick FAQs</span>
            </Link>
          </div>

          {filteredTopics.length === 0 ? (
            <div className="bg-surface-subtle border border-outline-subtle rounded-lg p-gutter-xl text-center flex flex-col items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-headline-lg text-on-surface-muted" aria-hidden="true">
                search_off
              </span>
              <h3 className="font-title text-title-lg text-on-surface">No matching help topics</h3>
              <p className="font-body text-body-md text-on-surface-muted max-w-md">
                Try another keyword or submit a support ticket below so our team can assist you directly.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
              {filteredTopics.map((topic) => (
                <article
                  key={topic.key}
                  className="h-full bg-surface border border-outline-subtle rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md hover:shadow-md transition-shadow"
                >
                  <div className="flex flex-col gap-gutter-sm">
                    <span className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${topic.iconBox}`}>
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        {topic.icon}
                      </span>
                    </span>
                    <h3 className="font-title text-title-lg text-on-surface">{topic.title}</h3>
                    <p className="font-body text-body-md text-on-surface-muted text-pretty">{topic.desc}</p>
                  </div>
                  <div className="flex flex-col gap-gutter-xs pt-gutter-sm border-t border-outline-subtle">
                    <Link
                      to={topic.primaryLink.to}
                      className={`inline-flex items-center justify-between font-label text-label-md hover:underline ${topic.primaryLink.color}`}
                    >
                      <span>{topic.primaryLink.label}</span>
                      <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                        arrow_forward
                      </span>
                    </Link>
                    {topic.secondaryLink.to ? (
                      <Link
                        to={topic.secondaryLink.to}
                        className={`inline-flex items-center justify-between font-label text-label-md text-on-surface ${topic.secondaryLink.hover}`}
                      >
                        <span>{topic.secondaryLink.label}</span>
                        <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                          arrow_forward
                        </span>
                      </Link>
                    ) : (
                      <a
                        href={topic.secondaryLink.href}
                        className={`inline-flex items-center justify-between font-label text-label-md text-on-surface ${topic.secondaryLink.hover}`}
                      >
                        <span>{topic.secondaryLink.label}</span>
                        <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                          arrow_forward
                        </span>
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 4. Step-by-Step Troubleshooting Guides */}
      <section className="bg-surface-subtle border-y border-outline-subtle py-section">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-md text-on-surface">Troubleshooting Guides</h2>
            <p className="font-body text-body-md text-on-surface-muted">
              Quick step-by-step fixes for the most common marketplace situations.
            </p>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            {TROUBLESHOOT_GUIDES.map((guide) => {
              const isOpen = openGuideId === guide.id
              return (
                <div
                  key={guide.id}
                  id={guide.id}
                  className={`faq-item ${isOpen ? 'is-open' : ''} bg-surface border border-outline-subtle rounded-lg`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenGuideId(isOpen ? '' : guide.id)}
                    className="w-full flex items-center justify-between gap-gutter-md p-gutter-lg text-left font-title text-title-md text-on-surface cursor-pointer rounded-lg"
                  >
                    <span>{guide.q}</span>
                    <span
                      className="material-symbols-outlined text-title-md text-on-surface-muted faq-chevron transition-transform duration-300 ease-out shrink-0"
                      aria-hidden="true"
                    >
                      expand_more
                    </span>
                  </button>
                  <div className="faq-panel">
                    <div className="faq-panel-inner">
                      <div className="px-gutter-lg pb-gutter-lg pt-gutter-sm border-t border-outline-subtle font-body text-body-md text-on-surface-muted flex flex-col gap-gutter-xs">
                        {guide.steps.map((s, idx) => (
                          <p key={idx}>
                            {s.text}
                            {s.linkText && s.linkTo ? (
                              <Link to={s.linkTo} className={s.linkClass}>
                                {s.linkText}
                              </Link>
                            ) : null}
                            {s.after || ''}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 5. Direct Support & Ticket Form */}
      <section id="support-ticket-form" className="py-section scroll-mt-36">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Left: Support Desk Info */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-md text-on-surface">Contact Support Desk</h2>
              <p className="font-body text-body-md text-on-surface-muted text-pretty">
                Need help with a specific listing, bid, or swap? Reach our Kolkata support team directly.
              </p>
            </div>

            <div className="bg-surface-subtle border border-outline-subtle rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-start gap-gutter-sm">
                <span className="w-9 h-9 rounded-full bg-primary-soft text-brand-primary-dark flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    call
                  </span>
                </span>
                <div className="flex flex-col">
                  <span className="font-label text-label-md text-on-surface-muted">Phone Support</span>
                  <a href="tel:+913340001234" className="font-title text-title-md text-on-surface hover:text-brand-primary-dark tabular-nums">
                    +91 33 4000 1234
                  </a>
                  <span className="font-body text-body-md text-on-surface-muted">Mon–Sat, 10:00 AM – 7:00 PM IST</span>
                </div>
              </div>

              <div className="flex items-start gap-gutter-sm pt-gutter-sm border-t border-outline-subtle">
                <span className="w-9 h-9 rounded-full bg-secondary-soft text-brand-secondary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    mail
                  </span>
                </span>
                <div className="flex flex-col">
                  <span className="font-label text-label-md text-on-surface-muted">Email Desk</span>
                  <a href="mailto:support@cashlessbazar.com" className="font-title text-title-md text-on-surface hover:text-brand-secondary">
                    support@cashlessbazar.com
                  </a>
                  <span className="font-body text-body-md text-on-surface-muted">Replies within 24–48 business hours</span>
                </div>
              </div>

              <div className="flex items-start gap-gutter-sm pt-gutter-sm border-t border-outline-subtle">
                <span className="w-9 h-9 rounded-full bg-exchange-soft text-brand-exchange flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    location_on
                  </span>
                </span>
                <div className="flex flex-col">
                  <span className="font-label text-label-md text-on-surface-muted">Kolkata Office</span>
                  <span className="font-body text-body-md text-on-surface">
                    P-24B C.I.T. Road, Scheme VIM, 1st Floor, Kolkata, West Bengal 700054
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Support Ticket Form */}
          <div className="lg:col-span-7 bg-surface border border-outline-subtle rounded-lg p-gutter-xl">
            <h3 className="font-title text-title-lg text-on-surface mb-gutter-xs">Submit a Support Request</h3>
            <p className="font-body text-body-md text-on-surface-muted mb-gutter-lg">
              Share your listing or order reference so we can look into it right away.
            </p>

            <form onSubmit={handleTicketSubmit} className="flex flex-col gap-gutter-md">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="ticket-topic" className="font-label text-label-md text-on-surface">
                    Issue Category
                  </label>
                  <select
                    id="ticket-topic"
                    value={ticketTopic}
                    onChange={(e) => setTicketTopic(e.target.value)}
                    className="w-full rounded-[8px] border border-outline-subtle bg-surface-subtle px-gutter-md py-gutter-sm pr-8 font-body text-body-md text-on-surface focus:border-brand-primary focus:outline-none"
                  >
                    <option value="listing">Listing &amp; Account Issue</option>
                    <option value="auction">Live Auction or Bid Question</option>
                    <option value="exchange">Item-for-Item Exchange</option>
                    <option value="returns">Returns &amp; Escrow Dispute</option>
                    <option value="safety">Trust &amp; Safety Report</option>
                  </select>
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="ticket-ref" className="font-label text-label-md text-on-surface">
                    Listing or Order ID (Optional)
                  </label>
                  <input
                    id="ticket-ref"
                    type="text"
                    value={ticketRef}
                    onChange={(e) => setTicketRef(e.target.value)}
                    placeholder="e.g. CB-40821"
                    className="w-full rounded-[8px] border border-outline-subtle bg-surface-subtle px-gutter-md py-gutter-sm font-mono text-mono-md text-on-surface placeholder:text-on-surface-muted focus:border-brand-primary focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="ticket-email" className="font-label text-label-md text-on-surface">
                  Your Email Address
                </label>
                <input
                  id="ticket-email"
                  type="email"
                  required
                  value={ticketEmail}
                  onChange={(e) => setTicketEmail(e.target.value)}
                  placeholder="you@example.in"
                  className="w-full rounded-[8px] border border-outline-subtle bg-surface-subtle px-gutter-md py-gutter-sm font-body text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-brand-primary focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="ticket-message" className="font-label text-label-md text-on-surface">
                  How can we help?
                </label>
                <textarea
                  id="ticket-message"
                  rows={4}
                  required
                  value={ticketMessage}
                  onChange={(e) => setTicketMessage(e.target.value)}
                  placeholder="Describe what happened, including dates or user handles if relevant..."
                  className="w-full rounded-[8px] border border-outline-subtle bg-surface-subtle px-gutter-md py-gutter-sm font-body text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-brand-primary focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-xs">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-gutter-xs bg-brand-primary-dark hover:bg-brand-primary text-on-brand px-gutter-lg py-gutter-sm rounded-[8px] font-label text-label-lg transition-colors"
                >
                  <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                    send
                  </span>
                  <span>Send Support Request</span>
                </button>
                <span className="font-body text-body-md text-on-surface-muted">Typical response: 24–48 hrs</span>
              </div>

              {ticketSent ? (
                <div
                  role="status"
                  className="bg-primary-soft border border-brand-primary/30 text-brand-primary-dark rounded-lg p-gutter-md flex items-center gap-gutter-sm font-body text-body-md"
                >
                  <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
                    check_circle
                  </span>
                  <span>Support request received! Our Kolkata team will reply within 24–48 business hours.</span>
                </div>
              ) : null}
            </form>
          </div>
        </div>
      </section>
    </div>
  )
}

export function PrivacyPolicyPage() {
  return (
    <div>
      {/* 2. Hero Header */}
      <section className="bg-surface-subtle border-b border-outline-subtle">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg py-gutter-xl lg:py-section">
          <nav aria-label="Breadcrumb" className="flex items-center gap-gutter-xs text-label-md font-label text-on-surface-muted mb-gutter-lg">
            <Link to="/" className="hover:text-brand-primary-dark transition-colors">
              Home
            </Link>
            <span className="material-symbols-outlined text-label-md" aria-hidden="true">
              chevron_right
            </span>
            <span className="text-on-surface">Privacy Policy</span>
          </nav>

          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <div className="inline-flex items-center gap-gutter-xs self-start bg-exchange-soft text-brand-exchange px-gutter-sm py-gutter-xs rounded-full border border-outline-subtle">
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                shield
              </span>
              <span className="font-label text-label-md">Our Policies &amp; Data Protection · Updated Dec 2026</span>
            </div>

            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
              Privacy, Data &amp; Returns Policy
            </h1>

            <p className="font-body text-body-lg text-on-surface-muted max-w-prose text-pretty">
              How CashlessBazar collects, safeguards, and uses your personal information, along with our return and dispute resolution rules for marketplace deals.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Key Privacy Commitments */}
      <section className="py-section border-b border-outline-subtle">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            <article className="bg-surface border border-outline-subtle rounded-lg p-gutter-xl flex flex-col gap-gutter-sm h-full">
              <div className="w-11 h-11 rounded-lg bg-primary-soft text-brand-primary-dark flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  lock
                </span>
              </div>
              <h2 className="font-title text-title-lg text-on-surface mt-gutter-xs">Zero Data Selling</h2>
              <p className="font-body text-body-md text-on-surface-muted text-pretty">
                We never sell, rent, or trade your phone number, email address, or browsing history to third-party advertisers or data brokers.
              </p>
            </article>

            <article className="bg-surface border border-outline-subtle rounded-lg p-gutter-xl flex flex-col gap-gutter-sm h-full">
              <div className="w-11 h-11 rounded-lg bg-secondary-soft text-brand-secondary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  visibility
                </span>
              </div>
              <h2 className="font-title text-title-lg text-on-surface mt-gutter-xs">Controlled Visibility</h2>
              <p className="font-body text-body-md text-on-surface-muted text-pretty">
                Your private contact details stay hidden until you choose to message a buyer, seller, or swap partner directly inside a deal.
              </p>
            </article>

            <article className="bg-surface border border-outline-subtle rounded-lg p-gutter-xl flex flex-col gap-gutter-sm h-full">
              <div className="w-11 h-11 rounded-lg bg-exchange-soft text-brand-exchange flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  assignment_return
                </span>
              </div>
              <h2 className="font-title text-title-lg text-on-surface mt-gutter-xs">Clear Returns &amp; Disputes</h2>
              <p className="font-body text-body-md text-on-surface-muted text-pretty">
                Transparent inspection-first rules for local handoffs, plus a 48-hour dispute window for verified deliveries and auction holds.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* 4. Detailed Policy & Table of Contents */}
      <section className="bg-surface-subtle py-section">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            {/* Sticky Table of Contents */}
            <aside className="lg:col-span-4 lg:sticky lg:top-36 lg:self-start flex flex-col gap-gutter-lg">
              <div className="bg-surface border border-outline-subtle rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
                <h2 className="font-title text-title-md text-on-surface pb-gutter-xs border-b border-outline-subtle">
                  On This Page
                </h2>
                <nav aria-label="Privacy policy sections" className="flex flex-col gap-gutter-xs pt-gutter-xs">
                  <a
                    href="#information-we-collect"
                    className="inline-flex items-center gap-gutter-xs px-2 py-1.5 rounded font-body text-body-md text-brand-exchange font-medium bg-exchange-soft/60 transition-colors"
                  >
                    <span className="material-symbols-outlined text-label-lg text-brand-exchange" aria-hidden="true">
                      arrow_right
                    </span>
                    <span>1. Information We Collect</span>
                  </a>
                  <a
                    href="#how-we-use-data"
                    className="inline-flex items-center gap-gutter-xs px-2 py-1.5 rounded font-body text-body-md text-on-surface-muted hover:text-brand-exchange hover:bg-surface-subtle transition-colors"
                  >
                    <span className="material-symbols-outlined text-label-lg text-brand-exchange" aria-hidden="true">
                      arrow_right
                    </span>
                    <span>2. How We Use Your Data</span>
                  </a>
                  <a
                    href="#sharing-and-visibility"
                    className="inline-flex items-center gap-gutter-xs px-2 py-1.5 rounded font-body text-body-md text-on-surface-muted hover:text-brand-exchange hover:bg-surface-subtle transition-colors"
                  >
                    <span className="material-symbols-outlined text-label-lg text-brand-exchange" aria-hidden="true">
                      arrow_right
                    </span>
                    <span>3. Sharing &amp; Profile Visibility</span>
                  </a>
                  <a
                    href="#returns-and-disputes"
                    className="inline-flex items-center gap-gutter-xs px-2 py-1.5 rounded font-body text-body-md text-on-surface-muted hover:text-brand-exchange hover:bg-surface-subtle transition-colors"
                  >
                    <span className="material-symbols-outlined text-label-lg text-brand-exchange" aria-hidden="true">
                      arrow_right
                    </span>
                    <span>4. Returns, Refunds &amp; Disputes</span>
                  </a>
                  <a
                    href="#cookies-and-security"
                    className="inline-flex items-center gap-gutter-xs px-2 py-1.5 rounded font-body text-body-md text-on-surface-muted hover:text-brand-exchange hover:bg-surface-subtle transition-colors"
                  >
                    <span className="material-symbols-outlined text-label-lg text-brand-exchange" aria-hidden="true">
                      arrow_right
                    </span>
                    <span>5. Cookies &amp; Data Security</span>
                  </a>
                  <a
                    href="#your-rights"
                    className="inline-flex items-center gap-gutter-xs px-2 py-1.5 rounded font-body text-body-md text-on-surface-muted hover:text-brand-exchange hover:bg-surface-subtle transition-colors"
                  >
                    <span className="material-symbols-outlined text-label-lg text-brand-exchange" aria-hidden="true">
                      arrow_right
                    </span>
                    <span>6. Your Rights &amp; Choices</span>
                  </a>
                  <a
                    href="#contact-grievance"
                    className="inline-flex items-center gap-gutter-xs px-2 py-1.5 rounded font-body text-body-md text-on-surface-muted hover:text-brand-exchange hover:bg-surface-subtle transition-colors"
                  >
                    <span className="material-symbols-outlined text-label-lg text-brand-exchange" aria-hidden="true">
                      arrow_right
                    </span>
                    <span>7. Grievance Officer</span>
                  </a>
                </nav>
              </div>

              <div className="bg-surface border border-outline-subtle rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
                <div className="flex items-center gap-gutter-xs text-brand-primary-dark">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    support_agent
                  </span>
                  <h3 className="font-title text-title-md text-on-surface">Privacy Questions?</h3>
                </div>
                <p className="font-body text-body-md text-on-surface-muted text-pretty">
                  Need a data export, account deletion, or help with a return dispute? Reach our Kolkata support desk directly.
                </p>
                <Link
                  to="/contact-us"
                  className="inline-flex items-center justify-center gap-gutter-xs bg-brand-primary-dark hover:bg-brand-primary text-on-brand px-gutter-md py-gutter-sm rounded-[8px] font-label text-label-lg transition-colors mt-gutter-xs"
                >
                  <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                    mail
                  </span>
                  <span>Contact Support</span>
                </Link>
              </div>
            </aside>

            {/* Policy Sections */}
            <div className="lg:col-span-8 flex flex-col gap-gutter-lg">
              {/* 1. Information We Collect */}
              <article
                id="information-we-collect"
                className="scroll-mt-36 bg-surface border border-outline-subtle rounded-lg p-gutter-xl flex flex-col gap-gutter-md"
              >
                <div className="flex items-center gap-gutter-sm">
                  <span className="w-9 h-9 rounded-lg bg-primary-soft text-brand-primary-dark flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      folder_shared
                    </span>
                  </span>
                  <h2 className="font-headline text-headline-md text-on-surface">1. Information We Collect</h2>
                </div>
                <p className="font-body text-body-md text-on-surface-muted text-pretty">
                  We collect only the information needed to operate CashlessBazar safely and connect local buyers, sellers, and swap partners:
                </p>
                <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-on-surface-muted">
                  <li className="flex items-start gap-gutter-xs">
                    <span className="material-symbols-outlined text-label-lg text-brand-primary-dark mt-0.5 shrink-0" aria-hidden="true">
                      check_circle
                    </span>
                    <span>
                      <strong className="text-on-surface font-medium">Account &amp; Profile Details:</strong> Your name, email address, phone number, city/locality, and optional verification badge status when you register or post an ad.
                    </span>
                  </li>
                  <li className="flex items-start gap-gutter-xs">
                    <span className="material-symbols-outlined text-label-lg text-brand-primary-dark mt-0.5 shrink-0" aria-hidden="true">
                      check_circle
                    </span>
                    <span>
                      <strong className="text-on-surface font-medium">Listing &amp; Trade Activity:</strong> Item photos, descriptions, asking prices, swap preferences, auction bids, saved items, and messages exchanged with other members.
                    </span>
                  </li>
                  <li className="flex items-start gap-gutter-xs">
                    <span className="material-symbols-outlined text-label-lg text-brand-primary-dark mt-0.5 shrink-0" aria-hidden="true">
                      check_circle
                    </span>
                    <span>
                      <strong className="text-on-surface font-medium">Technical &amp; Security Logs:</strong> Device type, browser version, IP address, and timestamps used strictly to prevent automated spam, shill bidding, and unauthorized access.
                    </span>
                  </li>
                </ul>
              </article>

              {/* 2. How We Use Your Data */}
              <article
                id="how-we-use-data"
                className="scroll-mt-36 bg-surface border border-outline-subtle rounded-lg p-gutter-xl flex flex-col gap-gutter-md"
              >
                <div className="flex items-center gap-gutter-sm">
                  <span className="w-9 h-9 rounded-lg bg-secondary-soft text-brand-secondary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      tune
                    </span>
                  </span>
                  <h2 className="font-headline text-headline-md text-on-surface">2. How We Use Your Data</h2>
                </div>
                <p className="font-body text-body-md text-on-surface-muted text-pretty">
                  Your data powers core marketplace features and keeps transactions trustworthy:
                </p>
                <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-on-surface-muted">
                  <li className="flex items-start gap-gutter-xs">
                    <span className="material-symbols-outlined text-label-lg text-brand-secondary mt-0.5 shrink-0" aria-hidden="true">
                      check_circle
                    </span>
                    <span>Publishing your Buy &amp; Sell, Exchange, and Live Auction listings to nearby users in your chosen city.</span>
                  </li>
                  <li className="flex items-start gap-gutter-xs">
                    <span className="material-symbols-outlined text-label-lg text-brand-secondary mt-0.5 shrink-0" aria-hidden="true">
                      check_circle
                    </span>
                    <span>Sending real-time alerts for new swap offers, outbid notifications, saved item price drops, and support replies.</span>
                  </li>
                  <li className="flex items-start gap-gutter-xs">
                    <span className="material-symbols-outlined text-label-lg text-brand-secondary mt-0.5 shrink-0" aria-hidden="true">
                      check_circle
                    </span>
                    <span>Detecting fraudulent listings, duplicate accounts, and payment scams before they reach the community.</span>
                  </li>
                </ul>
              </article>

              {/* 3. Sharing & Profile Visibility */}
              <article
                id="sharing-and-visibility"
                className="scroll-mt-36 bg-surface border border-outline-subtle rounded-lg p-gutter-xl flex flex-col gap-gutter-md"
              >
                <div className="flex items-center gap-gutter-sm">
                  <span className="w-9 h-9 rounded-lg bg-exchange-soft text-brand-exchange flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      share
                    </span>
                  </span>
                  <h2 className="font-headline text-headline-md text-on-surface">3. Sharing &amp; Profile Visibility</h2>
                </div>
                <p className="font-body text-body-md text-on-surface-muted text-pretty">
                  Public listings display your first name, neighborhood, verified status, and item details. Your email address and full street address are never shown publicly. We only share limited data with trusted cloud hosting and OTP/SMS delivery partners under strict confidentiality, or with legal authorities when required by Indian law.
                </p>
              </article>

              {/* 4. Returns, Refunds & Disputes */}
              <article
                id="returns-and-disputes"
                className="scroll-mt-36 bg-surface border border-outline-subtle rounded-lg p-gutter-xl flex flex-col gap-gutter-md"
              >
                <div className="flex items-center gap-gutter-sm">
                  <span className="w-9 h-9 rounded-lg bg-primary-soft text-brand-primary-dark flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      assignment_return
                    </span>
                  </span>
                  <h2 className="font-headline text-headline-md text-on-surface">4. Returns, Refunds &amp; Dispute Policy</h2>
                </div>
                <p className="font-body text-body-md text-on-surface-muted text-pretty">
                  CashlessBazar supports both direct local handoffs and verified marketplace trades. Return eligibility depends on how the transaction was completed:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <div className="bg-surface-subtle border border-outline-subtle rounded-lg p-gutter-md flex flex-col gap-gutter-xs">
                    <span className="font-title text-title-md text-on-surface">Local In-Person Deals</span>
                    <p className="font-body text-body-md text-on-surface-muted text-pretty">
                      Buyers and swap partners must inspect items in person before paying or handing over goods. Once completed face-to-face, deals are final unless deliberate fraud is reported within 24 hours.
                    </p>
                  </div>
                  <div className="bg-surface-subtle border border-outline-subtle rounded-lg p-gutter-md flex flex-col gap-gutter-xs">
                    <span className="font-title text-title-md text-on-surface">Verified &amp; Auction Orders</span>
                    <p className="font-body text-body-md text-on-surface-muted text-pretty">
                      Items shipped or held via verified escrow qualify for a 48-hour return claim if damaged, defective, or materially different from the listing photos. Non-winning auction holds are released automatically.
                    </p>
                  </div>
                </div>
              </article>

              {/* 5. Cookies & Data Security */}
              <article
                id="cookies-and-security"
                className="scroll-mt-36 bg-surface border border-outline-subtle rounded-lg p-gutter-xl flex flex-col gap-gutter-md"
              >
                <div className="flex items-center gap-gutter-sm">
                  <span className="w-9 h-9 rounded-lg bg-secondary-soft text-brand-secondary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      security
                    </span>
                  </span>
                  <h2 className="font-headline text-headline-md text-on-surface">5. Cookies &amp; Data Security</h2>
                </div>
                <p className="font-body text-body-md text-on-surface-muted text-pretty">
                  We use essential cookies to keep you signed in, remember your selected city filter, and protect forms against abuse. All traffic is encrypted via HTTPS/TLS, and account records are protected with role-based access controls. We retain personal data only while your account remains active or as required for dispute resolution and tax/legal compliance.
                </p>
              </article>

              {/* 6. Your Rights & Choices */}
              <article
                id="your-rights"
                className="scroll-mt-36 bg-surface border border-outline-subtle rounded-lg p-gutter-xl flex flex-col gap-gutter-md"
              >
                <div className="flex items-center gap-gutter-sm">
                  <span className="w-9 h-9 rounded-lg bg-exchange-soft text-brand-exchange flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      manage_accounts
                    </span>
                  </span>
                  <h2 className="font-headline text-headline-md text-on-surface">6. Your Rights &amp; Choices</h2>
                </div>
                <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-on-surface-muted">
                  <li className="flex items-start gap-gutter-xs">
                    <span className="material-symbols-outlined text-label-lg text-brand-exchange mt-0.5 shrink-0" aria-hidden="true">
                      check_circle
                    </span>
                    <span>
                      <strong className="text-on-surface font-medium">Access &amp; Correction:</strong> Review or update your profile details, city, and active listings at any time.
                    </span>
                  </li>
                  <li className="flex items-start gap-gutter-xs">
                    <span className="material-symbols-outlined text-label-lg text-brand-exchange mt-0.5 shrink-0" aria-hidden="true">
                      check_circle
                    </span>
                    <span>
                      <strong className="text-on-surface font-medium">Account Deletion:</strong> Request permanent deletion of your account and personal data by emailing{' '}
                      <a href="mailto:support@cashlessbazar.com" className="text-brand-secondary underline hover:text-brand-primary-dark">
                        support@cashlessbazar.com
                      </a>.
                    </span>
                  </li>
                  <li className="flex items-start gap-gutter-xs">
                    <span className="material-symbols-outlined text-label-lg text-brand-exchange mt-0.5 shrink-0" aria-hidden="true">
                      check_circle
                    </span>
                    <span>
                      <strong className="text-on-surface font-medium">Notification Preferences:</strong> Unsubscribe from promotional digests while keeping critical bid and safety alerts active.
                    </span>
                  </li>
                </ul>
              </article>

              {/* 7. Grievance Officer */}
              <article
                id="contact-grievance"
                className="scroll-mt-36 bg-surface border border-outline-subtle rounded-lg p-gutter-xl flex flex-col gap-gutter-md"
              >
                <div className="flex items-center gap-gutter-sm">
                  <span className="w-9 h-9 rounded-lg bg-primary-soft text-brand-primary-dark flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      gavel
                    </span>
                  </span>
                  <h2 className="font-headline text-headline-md text-on-surface">
                    7. Grievance Officer &amp; Registered Office
                  </h2>
                </div>
                <p className="font-body text-body-md text-on-surface-muted text-pretty">
                  In accordance with applicable Indian data protection and e-commerce rules, questions or complaints regarding privacy or returns may be addressed to our Grievance Desk:
                </p>
                <div className="bg-surface-subtle border border-outline-subtle rounded-lg p-gutter-md flex flex-col gap-gutter-xs font-body text-body-md text-on-surface-muted">
                  <p className="text-on-surface font-medium">Cashless Bazar Private Limited</p>
                  <p>P-24B C.I.T. Road, Scheme VIM, 1st Floor, Kolkata, West Bengal 700054</p>
                  <p>
                    Email:{' '}
                    <a href="mailto:support@cashlessbazar.com" className="text-brand-secondary hover:underline">
                      support@cashlessbazar.com
                    </a>{' '}
                    · Phone:{' '}
                    <a href="tel:+913340001234" className="text-brand-primary-dark hover:underline">
                      +91 33 4000 1234
                    </a>
                  </p>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export function TermsConditionsPage() {
  return (
    <div>
      {/* 2. Hero Header */}
      <section className="bg-surface-subtle border-b border-outline-subtle">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg py-gutter-xl lg:py-section">
          <nav aria-label="Breadcrumb" className="flex items-center gap-gutter-xs text-label-md font-label text-on-surface-muted mb-gutter-lg">
            <Link to="/" className="hover:text-brand-primary-dark transition-colors">
              Home
            </Link>
            <span className="material-symbols-outlined text-label-md" aria-hidden="true">
              chevron_right
            </span>
            <span className="text-on-surface">Terms &amp; Conditions</span>
          </nav>

          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <div className="inline-flex items-center gap-gutter-xs self-start bg-exchange-soft text-brand-exchange px-gutter-sm py-gutter-xs rounded-full border border-outline-subtle">
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                description
              </span>
              <span className="font-label text-label-md">User Agreement · Effective Dec 2026</span>
            </div>

            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
              Terms &amp; Conditions
            </h1>

            <p className="font-body text-body-lg text-on-surface-muted max-w-prose text-pretty">
              The rules and commitments that govern buying, selling, item-for-item exchanges, and live auctions on CashlessBazar.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Key Commitments */}
      <section className="py-section border-b border-outline-subtle">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            <article className="bg-surface border border-outline-subtle rounded-lg p-gutter-xl flex flex-col gap-gutter-sm h-full">
              <div className="w-11 h-11 rounded-lg bg-primary-soft text-brand-primary-dark flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  badge
                </span>
              </div>
              <h2 className="font-title text-title-lg text-on-surface mt-gutter-xs">18+ &amp; Honest Listings</h2>
              <p className="font-body text-body-md text-on-surface-muted text-pretty">
                You must be at least 18 years old and accurately describe item condition, defects, and ownership in every listing.
              </p>
            </article>

            <article className="bg-surface border border-outline-subtle rounded-lg p-gutter-xl flex flex-col gap-gutter-sm h-full">
              <div className="w-11 h-11 rounded-lg bg-secondary-soft text-brand-secondary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  gavel
                </span>
              </div>
              <h2 className="font-title text-title-lg text-on-surface mt-gutter-xs">Binding Bids &amp; Swaps</h2>
              <p className="font-body text-body-md text-on-surface-muted text-pretty">
                Winning auction bids and accepted exchange offers carry a 24-hour commitment to coordinate inspection and handoff.
              </p>
            </article>

            <article className="bg-surface border border-outline-subtle rounded-lg p-gutter-xl flex flex-col gap-gutter-sm h-full">
              <div className="w-11 h-11 rounded-lg bg-danger-soft text-brand-danger-dark flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  block
                </span>
              </div>
              <h2 className="font-title text-title-lg text-on-surface mt-gutter-xs">Zero Prohibited Goods</h2>
              <p className="font-body text-body-md text-on-surface-muted text-pretty">
                Counterfeit products, stolen devices, weapons, and restricted items are strictly banned and lead to immediate account suspension.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* 4. Detailed Terms & Sticky Sidebar */}
      <section className="bg-surface-subtle py-section">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            {/* Sticky Table of Contents */}
            <aside className="lg:col-span-4 lg:sticky lg:top-36 lg:self-start flex flex-col gap-gutter-lg">
              <div className="bg-surface border border-outline-subtle rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
                <h2 className="font-title text-title-md text-on-surface pb-gutter-xs border-b border-outline-subtle">
                  On This Page
                </h2>
                <nav aria-label="Terms and conditions sections" className="flex flex-col gap-gutter-xs pt-gutter-xs">
                  <a
                    href="#acceptance"
                    className="inline-flex items-center gap-gutter-xs px-2 py-1.5 rounded font-body text-body-md text-brand-exchange font-medium bg-exchange-soft/60 transition-colors"
                  >
                    <span className="material-symbols-outlined text-label-lg text-brand-exchange" aria-hidden="true">
                      arrow_right
                    </span>
                    <span>1. Acceptance &amp; Eligibility</span>
                  </a>
                  <a
                    href="#accounts"
                    className="inline-flex items-center gap-gutter-xs px-2 py-1.5 rounded font-body text-body-md text-on-surface-muted hover:text-brand-exchange hover:bg-surface-subtle transition-colors"
                  >
                    <span className="material-symbols-outlined text-label-lg text-brand-exchange" aria-hidden="true">
                      arrow_right
                    </span>
                    <span>2. Account Responsibilities</span>
                  </a>
                  <a
                    href="#listings-prohibited"
                    className="inline-flex items-center gap-gutter-xs px-2 py-1.5 rounded font-body text-body-md text-on-surface-muted hover:text-brand-exchange hover:bg-surface-subtle transition-colors"
                  >
                    <span className="material-symbols-outlined text-label-lg text-brand-exchange" aria-hidden="true">
                      arrow_right
                    </span>
                    <span>3. Listings &amp; Prohibited Items</span>
                  </a>
                  <a
                    href="#marketplace-modes"
                    className="inline-flex items-center gap-gutter-xs px-2 py-1.5 rounded font-body text-body-md text-on-surface-muted hover:text-brand-exchange hover:bg-surface-subtle transition-colors"
                  >
                    <span className="material-symbols-outlined text-label-lg text-brand-exchange" aria-hidden="true">
                      arrow_right
                    </span>
                    <span>4. Buy &amp; Sell, Swap &amp; Auctions</span>
                  </a>
                  <a
                    href="#fees-taxes"
                    className="inline-flex items-center gap-gutter-xs px-2 py-1.5 rounded font-body text-body-md text-on-surface-muted hover:text-brand-exchange hover:bg-surface-subtle transition-colors"
                  >
                    <span className="material-symbols-outlined text-label-lg text-brand-exchange" aria-hidden="true">
                      arrow_right
                    </span>
                    <span>5. Fees, Deposits &amp; Taxes</span>
                  </a>
                  <a
                    href="#liability"
                    className="inline-flex items-center gap-gutter-xs px-2 py-1.5 rounded font-body text-body-md text-on-surface-muted hover:text-brand-exchange hover:bg-surface-subtle transition-colors"
                  >
                    <span className="material-symbols-outlined text-label-lg text-brand-exchange" aria-hidden="true">
                      arrow_right
                    </span>
                    <span>6. Limitation of Liability</span>
                  </a>
                  <a
                    href="#governing-law"
                    className="inline-flex items-center gap-gutter-xs px-2 py-1.5 rounded font-body text-body-md text-on-surface-muted hover:text-brand-exchange hover:bg-surface-subtle transition-colors"
                  >
                    <span className="material-symbols-outlined text-label-lg text-brand-exchange" aria-hidden="true">
                      arrow_right
                    </span>
                    <span>7. Governing Law &amp; Contact</span>
                  </a>
                </nav>
              </div>

              <div className="bg-surface border border-outline-subtle rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
                <div className="flex items-center gap-gutter-xs text-brand-secondary">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    gavel
                  </span>
                  <h3 className="font-title text-title-md text-on-surface">Auction &amp; Swap Rules</h3>
                </div>
                <p className="font-body text-body-md text-on-surface-muted text-pretty">
                  Looking for step-by-step bidding timers, anti-sniping windows, or barter valuation rules?
                </p>
                <Link
                  to="/auction-swap-rules"
                  className="inline-flex items-center justify-center gap-gutter-xs bg-brand-secondary hover:bg-brand-primary-dark text-on-brand px-gutter-md py-gutter-sm rounded-[8px] font-label text-label-lg transition-colors mt-gutter-xs"
                >
                  <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                    menu_book
                  </span>
                  <span>View Rules</span>
                </Link>
              </div>
            </aside>

            {/* Terms Sections */}
            <div className="lg:col-span-8 flex flex-col gap-gutter-lg">
              {/* 1. Acceptance & Eligibility */}
              <article
                id="acceptance"
                className="scroll-mt-36 bg-surface border border-outline-subtle rounded-lg p-gutter-xl flex flex-col gap-gutter-md"
              >
                <div className="flex items-center gap-gutter-sm">
                  <span className="w-9 h-9 rounded-lg bg-primary-soft text-brand-primary-dark flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      task_alt
                    </span>
                  </span>
                  <h2 className="font-headline text-headline-md text-on-surface">1. Acceptance &amp; Eligibility</h2>
                </div>
                <p className="font-body text-body-md text-on-surface-muted text-pretty">
                  By accessing or using CashlessBazar (operated by Cashless Bazar Private Limited), you agree to these Terms &amp; Conditions and our Privacy Policy. You must be at least 18 years old and legally capable of entering into binding agreements under Indian law to list items, place bids, or propose exchanges.
                </p>
              </article>

              {/* 2. Account Responsibilities */}
              <article
                id="accounts"
                className="scroll-mt-36 bg-surface border border-outline-subtle rounded-lg p-gutter-xl flex flex-col gap-gutter-md"
              >
                <div className="flex items-center gap-gutter-sm">
                  <span className="w-9 h-9 rounded-lg bg-secondary-soft text-brand-secondary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      person_check
                    </span>
                  </span>
                  <h2 className="font-headline text-headline-md text-on-surface">2. Account Responsibilities</h2>
                </div>
                <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-on-surface-muted">
                  <li className="flex items-start gap-gutter-xs">
                    <span className="material-symbols-outlined text-label-lg text-brand-secondary mt-0.5 shrink-0" aria-hidden="true">
                      check_circle
                    </span>
                    <span>Maintain one active personal or business account with accurate phone and city details.</span>
                  </li>
                  <li className="flex items-start gap-gutter-xs">
                    <span className="material-symbols-outlined text-label-lg text-brand-secondary mt-0.5 shrink-0" aria-hidden="true">
                      check_circle
                    </span>
                    <span>
                      Keep your login credentials confidential; you are responsible for all listings, bids, and messages sent from your account.
                    </span>
                  </li>
                  <li className="flex items-start gap-gutter-xs">
                    <span className="material-symbols-outlined text-label-lg text-brand-secondary mt-0.5 shrink-0" aria-hidden="true">
                      check_circle
                    </span>
                    <span>
                      Do not create duplicate accounts to manipulate auction prices (shill bidding) or bypass moderation bans.
                    </span>
                  </li>
                </ul>
              </article>

              {/* 3. Listings & Prohibited Items */}
              <article
                id="listings-prohibited"
                className="scroll-mt-36 bg-surface border border-outline-subtle rounded-lg p-gutter-xl flex flex-col gap-gutter-md"
              >
                <div className="flex items-center gap-gutter-sm">
                  <span className="w-9 h-9 rounded-lg bg-danger-soft text-brand-danger-dark flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      report_problem
                    </span>
                  </span>
                  <h2 className="font-headline text-headline-md text-on-surface">3. Listings &amp; Prohibited Items</h2>
                </div>
                <p className="font-body text-body-md text-on-surface-muted text-pretty">
                  Sellers must use real, unedited photos of the actual item and clearly disclose scratches, repairs, or missing accessories. The following items are strictly prohibited:
                </p>
                <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-on-surface-muted">
                  <li className="flex items-start gap-gutter-xs">
                    <span className="material-symbols-outlined text-label-lg text-brand-danger-dark mt-0.5 shrink-0" aria-hidden="true">
                      cancel
                    </span>
                    <span>Stolen property, counterfeit/replica electronics or watches, and IMEI-locked devices.</span>
                  </li>
                  <li className="flex items-start gap-gutter-xs">
                    <span className="material-symbols-outlined text-label-lg text-brand-danger-dark mt-0.5 shrink-0" aria-hidden="true">
                      cancel
                    </span>
                    <span>Weapons, ammunition, hazardous chemicals, prescription drugs, or regulated wildlife products.</span>
                  </li>
                  <li className="flex items-start gap-gutter-xs">
                    <span className="material-symbols-outlined text-label-lg text-brand-danger-dark mt-0.5 shrink-0" aria-hidden="true">
                      cancel
                    </span>
                    <span>Misleading clickbait listings, spam, or off-platform phishing payment links.</span>
                  </li>
                </ul>
              </article>

              {/* 4. Buy & Sell, Swap & Auctions */}
              <article
                id="marketplace-modes"
                className="scroll-mt-36 bg-surface border border-outline-subtle rounded-lg p-gutter-xl flex flex-col gap-gutter-md"
              >
                <div className="flex items-center gap-gutter-sm">
                  <span className="w-9 h-9 rounded-lg bg-exchange-soft text-brand-exchange flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      swap_horiz
                    </span>
                  </span>
                  <h2 className="font-headline text-headline-md text-on-surface">4. Buy &amp; Sell, Swap &amp; Auctions</h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
                  <div className="bg-surface-subtle border border-outline-subtle rounded-lg p-gutter-md flex flex-col gap-gutter-xs">
                    <span className="font-title text-title-md text-brand-primary-dark">Buy &amp; Sell</span>
                    <p className="font-body text-body-md text-on-surface-muted text-pretty">
                      Fixed or negotiable local deals. Inspect items thoroughly in person before paying via cash or UPI.
                    </p>
                  </div>
                  <div className="bg-surface-subtle border border-outline-subtle rounded-lg p-gutter-md flex flex-col gap-gutter-xs">
                    <span className="font-title text-title-md text-brand-exchange">Exchange</span>
                    <p className="font-body text-body-md text-on-surface-muted text-pretty">
                      Item-for-item swaps (plus optional cash top-up) agreed in chat. Both parties inspect both items at handoff.
                    </p>
                  </div>
                  <div className="bg-surface-subtle border border-outline-subtle rounded-lg p-gutter-md flex flex-col gap-gutter-xs">
                    <span className="font-title text-title-md text-brand-secondary">Live Auctions</span>
                    <p className="font-body text-body-md text-on-surface-muted text-pretty">
                      All bids are binding. Last-minute bids extend the timer by 2 minutes; winners must confirm within 24 hours.
                    </p>
                  </div>
                </div>
              </article>

              {/* 5. Fees, Deposits & Taxes */}
              <article
                id="fees-taxes"
                className="scroll-mt-36 bg-surface border border-outline-subtle rounded-lg p-gutter-xl flex flex-col gap-gutter-md"
              >
                <div className="flex items-center gap-gutter-sm">
                  <span className="w-9 h-9 rounded-lg bg-primary-soft text-brand-primary-dark flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      payments
                    </span>
                  </span>
                  <h2 className="font-headline text-headline-md text-on-surface">5. Fees, Deposits &amp; Taxes</h2>
                </div>
                <p className="font-body text-body-md text-on-surface-muted text-pretty">
                  Standard Buy &amp; Sell and Exchange listings on CashlessBazar are free to post. Optional featured boosts, verified escrow, or high-value auction participation holds display any applicable service fee clearly before you confirm. Users are responsible for any GST or personal taxes applicable to their sales.
                </p>
              </article>

              {/* 6. Limitation of Liability */}
              <article
                id="liability"
                className="scroll-mt-36 bg-surface border border-outline-subtle rounded-lg p-gutter-xl flex flex-col gap-gutter-md"
              >
                <div className="flex items-center gap-gutter-sm">
                  <span className="w-9 h-9 rounded-lg bg-secondary-soft text-brand-secondary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      shield
                    </span>
                  </span>
                  <h2 className="font-headline text-headline-md text-on-surface">6. Limitation of Liability</h2>
                </div>
                <p className="font-body text-body-md text-on-surface-muted text-pretty">
                  CashlessBazar acts as a venue connecting independent buyers, sellers, and swap partners. Except where verified escrow is explicitly used, we do not take ownership of listed items or guarantee third-party product warranties. Our Trust &amp; Safety team will assist with dispute mediation and remove bad actors, but our maximum liability is limited to fees paid directly to CashlessBazar for the disputed transaction.
                </p>
              </article>

              {/* 7. Governing Law & Contact */}
              <article
                id="governing-law"
                className="scroll-mt-36 bg-surface border border-outline-subtle rounded-lg p-gutter-xl flex flex-col gap-gutter-md"
              >
                <div className="flex items-center gap-gutter-sm">
                  <span className="w-9 h-9 rounded-lg bg-exchange-soft text-brand-exchange flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      balance
                    </span>
                  </span>
                  <h2 className="font-headline text-headline-md text-on-surface">7. Governing Law &amp; Contact</h2>
                </div>
                <p className="font-body text-body-md text-on-surface-muted text-pretty">
                  These Terms &amp; Conditions are governed by the laws of India, with exclusive jurisdiction in the courts of Kolkata, West Bengal. For legal notices or policy questions, contact:
                </p>
                <div className="bg-surface-subtle border border-outline-subtle rounded-lg p-gutter-md flex flex-col gap-gutter-xs font-body text-body-md text-on-surface-muted">
                  <p className="text-on-surface font-medium">Cashless Bazar Private Limited</p>
                  <p>P-24B C.I.T. Road, Scheme VIM, 1st Floor, Kolkata, West Bengal 700054</p>
                  <p>
                    Email:{' '}
                    <a href="mailto:support@cashlessbazar.com" className="text-brand-secondary hover:underline">
                      support@cashlessbazar.com
                    </a>{' '}
                    · Phone:{' '}
                    <a href="tel:+913340001234" className="text-brand-primary-dark hover:underline">
                      +91 33 4000 1234
                    </a>
                  </p>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
