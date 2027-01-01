import { Link } from 'react-router-dom'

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

