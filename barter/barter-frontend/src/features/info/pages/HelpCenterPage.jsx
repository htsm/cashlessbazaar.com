import { useState } from 'react'
import { Link } from 'react-router-dom'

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
    q: 'My listing is pending review or was paused â€” how do I fix it?',
    steps: [
      { text: '1. Open ', linkText: 'My Listings', linkTo: '/account/listings', linkClass: 'text-brand-primary-dark underline', after: ' and check the status badge beside your ad.' },
      { text: '2. Make sure at least 2 clear, unedited photos of the actual item are uploaded (stock images are automatically flagged).' },
      { text: '3. Confirm the title and description do not include external phone numbers, links, or restricted items from our ', linkText: 'Rules', linkTo: '/auction-swap-rules', linkClass: 'text-brand-primary-dark underline', after: '.' },
    ],
  },
  {
    id: 'guide-auction-outbid',
    q: 'I won a live auction â€” how do I complete pickup or escrow?',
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
    q: 'Someone asked me to scan a UPI QR code or pay an advance â€” what should I do?',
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
    toast.success('Support request submitted! We will reply within 24â€“48 hours.')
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
                  <span className="font-body text-body-md text-on-surface-muted">Monâ€“Sat, 10:00 AM â€“ 7:00 PM IST</span>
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
                  <span className="font-body text-body-md text-on-surface-muted">Replies within 24â€“48 business hours</span>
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
                <span className="font-body text-body-md text-on-surface-muted">Typical response: 24â€“48 hrs</span>
              </div>

              {ticketSent ? (
                <div
                  role="status"
                  className="bg-primary-soft border border-brand-primary/30 text-brand-primary-dark rounded-lg p-gutter-md flex items-center gap-gutter-sm font-body text-body-md"
                >
                  <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
                    check_circle
                  </span>
                  <span>Support request received! Our Kolkata team will reply within 24â€“48 business hours.</span>
                </div>
              ) : null}
            </form>
          </div>
        </div>
      </section>
    </div>
  )
}

