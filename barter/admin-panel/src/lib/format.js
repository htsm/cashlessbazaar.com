import { API_ORIGIN } from './constants'

export function formatPrice(price, currency = 'INR') {
  if (price === null || price === undefined || price === '') return 'Price on request'
  const num = Number(price)
  if (Number.isNaN(num)) return String(price)
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(num)
}

export function formatDate(value) {
  if (!value) return '-'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return String(value)
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export function resolveImageUrl(path) {
  if (!path) return null
  if (/^https?:\/\//i.test(path)) return path
  const normalized = path.startsWith('/') ? path : `/${path}`
  return `${API_ORIGIN}${normalized}`
}

export function normalizeApiError(error) {
  const status = error?.response?.status ?? 0
  const data = error?.response?.data
  const message =
    data?.message ||
    (status === 0
      ? 'Network error. Please check your connection.'
      : 'Something went wrong. Please try again.')
  const errors = data?.errors || null
  return { status, message, errors, raw: error }
}

export function buildCategoryTree(categories = []) {
  const map = new Map()
  const roots = []
  categories.forEach((cat) => {
    map.set(cat.id, { ...cat, children: [] })
  })
  categories.forEach((cat) => {
    const node = map.get(cat.id)
    if (cat.parent_id && map.has(cat.parent_id)) {
      map.get(cat.parent_id).children.push(node)
    } else {
      roots.push(node)
    }
  })
  return roots
}
