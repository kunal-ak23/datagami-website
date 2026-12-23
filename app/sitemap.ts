import type { MetadataRoute } from 'next'
import { PAGES } from '@/lib/data/pages'
import { publishedBlogEntries } from '@/lib/blog-posts'
import { absUrl } from '@/lib/seo'

// Built from the page registry (lib/data/pages.ts), each page with the date its own content last changed,
// plus every published blog entry (database posts and file-based articles). Drafts are never listed.
export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages: MetadataRoute.Sitemap = PAGES.map((p) => ({
    url: absUrl(p.path),
    lastModified: new Date(`${p.updated}T00:00:00+05:30`),
    changeFrequency: p.freq,
    priority: p.priority,
  }))
  const posts = await publishedBlogEntries()
  const newest = posts.map((p) => p.updated).sort((a, b) => b.getTime() - a.getTime())[0]
  return [
    ...pages,
    { url: absUrl('/blog'), ...(newest ? { lastModified: newest } : {}), changeFrequency: 'weekly', priority: 0.6 },
    ...posts.map((p) => ({
      url: absUrl(`/blog/${p.slug}`),
      lastModified: p.updated,
      changeFrequency: 'monthly' as const,
      priority: 0.5,
    })),
  ]
}
