import { queryCollection } from '@nuxt/content/server'

function esc(s: unknown): string {
  return String(s ?? '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&apos;')
}

export default defineEventHandler(async (event) => {
  const { public: pub } = useRuntimeConfig(event)
  const base = String(pub.siteUrl).replace(/\/$/, '')
  const posts = await queryCollection(event, 'posts').order('date', 'DESC').all()
  const items = posts.map((p: any) => `    <item>
      <title>${esc(p.title)}</title>
      <link>${base}${p.path}/</link>
      <guid isPermaLink="true">${base}${p.path}/</guid>
      <pubDate>${new Date(p.date).toUTCString()}</pubDate>
      <description>${esc(p.description)}</description>
    </item>`).join('\n')
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(pub.siteTitle)}</title>
    <link>${base}/</link>
    <description>${esc(pub.siteDescription)}</description>
    <atom:link href="${base}/index.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>`
  setHeader(event, 'content-type', 'application/rss+xml; charset=utf-8')
  return xml
})
