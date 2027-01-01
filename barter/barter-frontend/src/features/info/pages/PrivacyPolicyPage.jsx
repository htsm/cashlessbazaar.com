import { Link } from 'react-router-dom'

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
              <span className="font-label text-label-md">Our Policies &amp; Data Protection Â· Updated Dec 2026</span>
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

