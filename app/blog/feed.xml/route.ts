import { publishedBlogEntries } from '@/lib/blog-posts'
import { absUrl } from '@/lib/seo'

// RSS feed of published blog entries (database posts and file-based articles). Drafts are never included.
export const revalidate = 3600

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

export async function GET() {
  const posts = await publishedBlogEntries()
  const items = posts
    .map(
      (p) => `    <item>
      <title>${esc(p.title)}</title>
      <link>${absUrl(`/blog/${p.slug}`)}</link>
      <guid isPermaLink="true">${absUrl(`/blog/${p.slug}`)}</guid>
      <pubDate>${p.date.toUTCString()}</pubDate>
      <description>${esc(p.excerpt)}</description>
    </item>`,
    )
    .join('\n')
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Datagami blog</title>
    <link>${absUrl('/blog')}</link>
    <atom:link href="${absUrl('/blog/feed.xml')}" rel="self" type="application/rss+xml" />
    <description>Articles from Datagami for universities and employers in India.</description>
    <language>en-IN</language>
${items}
  </channel>
</rss>
`
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } })
}
