export const API_URL =
  import.meta.env.VITE_API_URL ||
  import.meta.env.VITE_API_BASE_URL ||
  'http://localhost:5000/api'

export const API_ORIGIN = API_URL.replace(/\/api\/?$/, '')
export const SITE_URL = import.meta.env.VITE_SITE_URL || 'http://localhost:5173'

export const LISTING_STATUSES = [
  { value: 'all', label: 'All' },
  { value: 'draft', label: 'Draft' },
  { value: 'pending', label: 'Pending' },
  { value: 'approved', label: 'Approved' },
  { value: 'rejected', label: 'Rejected' },
  { value: 'paused', label: 'Paused' },
  { value: 'sold', label: 'Sold' },
  { value: 'exchanged', label: 'Exchanged' },
]

export const PRODUCT_CONDITIONS = [
  { value: 'new', label: 'New' },
  { value: 'like_new', label: 'Like New' },
  { value: 'good', label: 'Good' },
  { value: 'fair', label: 'Fair' },
  { value: 'used', label: 'Used' },
]

export const SERVICE_MODES = [
  { value: 'online', label: 'Online' },
  { value: 'offline', label: 'Offline' },
  { value: 'both', label: 'Both' },
]

export const PRICE_TYPES = [
  { value: 'fixed', label: 'Fixed' },
  { value: 'hourly', label: 'Hourly' },
  { value: 'daily', label: 'Daily' },
]

export const SELLING_MODE_LABELS = {
  buy_only: 'Buy only',
  buy_exchange: 'Buy or Exchange',
  auction: 'Auction',
}

export const STATUS_STYLES = {
  draft: 'bg-zinc-100 text-zinc-700',
  pending: 'bg-amber-100 text-amber-800',
  approved: 'bg-emerald-100 text-emerald-800',
  rejected: 'bg-red-100 text-red-800',
  paused: 'bg-slate-100 text-slate-700',
  expired: 'bg-slate-100 text-slate-700',
  sold: 'bg-violet-100 text-violet-800',
  exchanged: 'bg-indigo-100 text-indigo-800',
}
