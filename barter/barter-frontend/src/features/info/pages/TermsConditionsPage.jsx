import { Link } from 'react-router-dom'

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
              <span className="font-label text-label-md">User Agreement Â· Effective Dec 2026</span>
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
                    Â· Phone:{' '}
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
