import { queryCollection } from '@nuxt/content/server'

export default defineEventHandler(async (event) => {
  const { public: pub } = useRuntimeConfig(event)
  const base = String(pub.siteUrl).replace(/\/$/, '')
  const posts = await queryCollection(event, 'posts').order('date', 'DESC').all()
  const notes = await queryCollection(event, 'notes').order('date', 'DESC').all()
  const tags = new Set<string>()
  for (const p of [...posts, ...notes] as any[]) {
    for (const t of (p.tags ?? [])) tags.add(String(t).toLowerCase().replace(/\s+/g, '-'))
  }
  const urls: Array<{ loc: string, lastmod?: string }> = [
    { loc: '/' }, { loc: '/posts/' }, { loc: '/notes/' }, { loc: '/tags/' },
    { loc: '/about/' }, { loc: '/collections/' }, { loc: '/for/' },
    ...posts.map((p: any) => ({ loc: `${p.path}/`, lastmod: p.date })),
    ...notes.map((n: any) => ({ loc: `${n.path}/`, lastmod: n.date })),
    ...[...tags].sort().map(t => ({ loc: `/tags/${t}/` })),
  ]
  const body = urls.map(u =>
    `  <url><loc>${base}${u.loc}</loc>${u.lastmod ? `<lastmod>${new Date(u.lastmod).toISOString().slice(0, 10)}</lastmod>` : ''}</url>`
  ).join('\n')
  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>`
})
