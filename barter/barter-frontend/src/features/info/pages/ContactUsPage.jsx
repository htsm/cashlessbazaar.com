import { useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'sonner'
import { apiClient } from '@/api/client'

export function ContactUsPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [topic, setTopic] = useState('general')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    const nextErrors = {}
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = 'Full name is required (at least 2 characters).'
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (!message.trim() || message.trim().length < 10) {
      nextErrors.message = 'Message must be at least 10 characters.'
    }
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    try {
      setSubmitting(true)
      await apiClient.post('/contact', {
        name: name.trim(),
        email: email.trim(),
        topic,
        message: message.trim(),
      })
      setSubmitted(true)
      setErrors({})
      toast.success('Message received! Our support team will reply within 24 hours.')
      setName('')
      setEmail('')
      setTopic('general')
      setMessage('')
    } catch (err) {
      toast.error(err.message || 'Could not submit your message. Please try again.')
    } finally {
      setSubmitting(false)
    }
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
                    Monday â€“ Saturday, 9:30 AM â€“ 6:30 PM IST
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

              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-gutter-md">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <label htmlFor="contact-name" className="font-label text-label-md text-on-surface">
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value)
                        if (errors.name) setErrors((prev) => ({ ...prev, name: '' }))
                      }}
                      placeholder="e.g. Anirban Sen"
                      className="w-full bg-surface border border-outline-subtle rounded-[8px] px-gutter-md py-gutter-sm font-body text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-brand-primary focus:outline-none"
                    />
                    {errors.name ? (
                      <p className="text-xs text-red-600">{errors.name}</p>
                    ) : null}
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <label htmlFor="contact-email" className="font-label text-label-md text-on-surface">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value)
                        if (errors.email) setErrors((prev) => ({ ...prev, email: '' }))
                      }}
                      placeholder="you@example.com"
                      className="w-full bg-surface border border-outline-subtle rounded-[8px] px-gutter-md py-gutter-sm font-body text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-brand-primary focus:outline-none"
                    />
                    {errors.email ? (
                      <p className="text-xs text-red-600">{errors.email}</p>
                    ) : null}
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
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value)
                      if (errors.message) setErrors((prev) => ({ ...prev, message: '' }))
                    }}
                    placeholder="Tell us how we can help..."
                    className="w-full bg-surface border border-outline-subtle rounded-[8px] px-gutter-md py-gutter-sm font-body text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-brand-primary focus:outline-none"
                  />
                  {errors.message ? (
                    <p className="text-xs text-red-600">{errors.message}</p>
                  ) : null}
                </div>

                <div className="pt-gutter-xs">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-gutter-xs bg-brand-primary-dark hover:bg-brand-primary disabled:opacity-60 text-on-brand px-gutter-lg py-gutter-sm rounded-[8px] font-label text-label-lg transition-colors"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      send
                    </span>
                    <span>{submitting ? 'Sending...' : 'Send Message'}</span>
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
                <span>CashlessBazar Marketplace Hub â€” Scheme VIM, Kolkata 700054</span>
              </div>
              <div className="flex items-center gap-gutter-md text-body-md font-body text-on-surface-muted">
                <span className="inline-flex items-center gap-gutter-xs">
                  <span className="material-symbols-outlined text-label-lg text-brand-primary-dark" aria-hidden="true">
                    schedule
                  </span>
                  <span>Monâ€“Sat: 9:30 AM â€“ 6:30 PM</span>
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

