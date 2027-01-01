import { Link } from 'react-router-dom'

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
                      Always test both items in person at a well-lit public locationâ€”never ship items blind or send advance deposits.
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
                Always use real photos of the actual itemâ€”stock images hiding damage or missing parts are not allowed.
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
                Our Kolkata support desk reviews flagged auctions and swap disputes promptly. Reach us Monday to Saturday, 9:30 AM â€“ 6:30 PM IST.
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

