// Content paths are language-agnostic (/posts/<slug>), while routes are
// locale-prefixed for non-default languages (/ja/posts/<slug>).
export function contentPath(routePath: string, locale: string, defaultLocale = 'en'): string {
  if (locale === defaultLocale) return routePath
  const prefix = `/${locale}`
  if (routePath === prefix) return '/'
  if (routePath.startsWith(prefix + '/')) return routePath.slice(prefix.length)
  return routePath
}
