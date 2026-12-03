interface SeoInput {
  title?: string
  description?: string
  image?: string
  type?: 'website' | 'article'
  path?: string
}

// Port of lightbi/layouts/partials/seo/* (main, opengraph, twitter,
// structured website/organization/article/breadcrumb).
export function useLightbiSeo(input: SeoInput = {}) {
  const config = useAppConfig()
  const route = useRoute()
  const siteTitle = config.title as string
  const base = (config.baseURL as string).replace(/\/$/, '')
  const path = input.path ?? route.path
  const url = base + path
  const title = input.title
    ? (path === '/' ? input.title : `${input.title} - ${siteTitle}`)
    : siteTitle
  const description = input.description ?? (config.params as any).description
  const image = input.image ? (input.image.startsWith('http') ? input.image : base + input.image) : undefined
  const author = config.author as any

  const jsonLd: Record<string, unknown>[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: siteTitle,
      url: base + '/',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: author?.name ?? siteTitle,
      url: author?.website ?? base + '/',
    },
  ]
  if (input.type === 'article') {
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: input.title,
      description,
      image,
      author: { '@type': 'Person', name: author?.name },
      mainEntityOfPage: url,
    })
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: siteTitle, item: base + '/' },
        { '@type': 'ListItem', position: 2, name: input.title, item: url },
      ],
    })
  }

  useHead({
    title,
    meta: [
      { name: 'description', content: description },
      ...(author?.name ? [{ name: 'author', content: author.name }] : []),
      { property: 'og:title', content: input.title ?? siteTitle },
      { property: 'og:description', content: description },
      ...(image ? [{ property: 'og:image', content: image }] : []),
      { property: 'og:url', content: url },
      { property: 'og:type', content: input.type ?? 'website' },
      { property: 'og:site_name', content: siteTitle },
      { name: 'twitter:card', content: 'summary' },
      { name: 'twitter:title', content: (input.title ?? siteTitle).slice(0, 70) },
      { name: 'twitter:description', content: (description ?? '').slice(0, 200) },
      ...(image ? [{ name: 'twitter:image', content: image }] : []),
      ...(author?.twitter ? [
        { name: 'twitter:site', content: `@${author.twitter}` },
        { name: 'twitter:creator', content: `@${author.twitter}` },
      ] : []),
    ],
    script: jsonLd.map((entry) => ({
      type: 'application/ld+json',
      innerHTML: JSON.stringify(entry),
    })),
  })
}
