import { useState } from 'react'
import { Link } from 'react-router-dom'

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
        desc: 'Post your item and clearly mention what you are looking to swap it forâ€”like a camera, tablet, or bicycle.',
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
                  <td className="py-gutter-md px-gutter-lg">1â€“3 days to match &amp; meet</td>
                  <td className="py-gutter-md px-gutter-lg">Fixed countdown window (24â€“72 hrs)</td>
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

