// Equivalent of Hugo's `02 January 2006` date layout (en).
export function formatDate(value: string | Date | undefined | null, locale = 'en-GB'): string {
  if (!value) return ''
  const d = value instanceof Date ? value : new Date(value)
  if (Number.isNaN(d.getTime())) return String(value)
  return new Intl.DateTimeFormat(locale, {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }).format(d)
}

// Equivalent of Hugo's `urlize`.
export function urlize(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}
