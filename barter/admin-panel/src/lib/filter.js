export function matchesSearch(search, ...values) {
  const query = String(search || '').trim().toLowerCase()
  if (!query) return true
  const terms = query.split(/\s+/)
  const haystack = values.map((value) => String(value ?? '').toLowerCase())
  return terms.every((term) => haystack.some((value) => value.includes(term)))
}

export function uniqueValues(items, field) {
  return [...new Set((items || []).map((item) => item?.[field]).filter(Boolean))]
}
