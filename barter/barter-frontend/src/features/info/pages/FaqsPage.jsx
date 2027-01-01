import { useState } from 'react'
import { Link } from 'react-router-dom'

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
                Our Kolkata support desk responds within 24â€“48 business hours for account, auction, or dispute inquiries.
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

