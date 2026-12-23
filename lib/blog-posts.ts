import { prisma } from '@/lib/db'
import { CLUSTERS, publishedArticles, visibleArticles, type Article } from '@/lib/articles'

/**
 * One list of blog entries from both sources: posts written in the admin editor (database) and the
 * file-based articles in content/articles. Database errors are logged and treated as "no database posts",
 * so the blog and the sitemap still render the file-based articles.
 */
export type BlogEntry = {
  slug: string
  title: string
  excerpt: string
  category: string
  date: Date
  updated: Date
  image?: string
  imageAlt?: string
  draft: boolean
  source: 'db' | 'file'
}

const CATEGORY: Record<string, string> = {
  'tech-degrees': 'Technology',
  'finance-degrees': 'Finance',
  skills: 'Education',
  platforms: 'Technology',
  hiring: 'Careers',
}

const fromArticle = (a: Article): BlogEntry => ({
  slug: a.slug,
  title: a.title,
  excerpt: a.description,
  category: CATEGORY[a.cluster] ?? CLUSTERS[a.cluster]?.name ?? 'Education',
  date: new Date(`${a.published}T00:00:00+05:30`),
  updated: new Date(`${a.updated}T00:00:00+05:30`),
  image: a.image,
  imageAlt: a.imageAlt,
  draft: a.status === 'draft',
  source: 'file',
})

export async function dbPublishedPosts() {
  try {
    return await prisma.blogPost.findMany({
      where: { status: 'PUBLISHED' },
      orderBy: { publishedAt: 'desc' },
      select: {
        slug: true,
        title: true,
        excerpt: true,
        category: true,
        publishedAt: true,
        updatedAt: true,
        featuredImage: true,
        featuredImageAlt: true,
      },
    })
  } catch (error) {
    console.error('Unable to load blog posts from the database:', error)
    return []
  }
}

async function entries(articles: Article[]): Promise<BlogEntry[]> {
  const files = articles.map(fromArticle)
  const fileSlugs = new Set(files.map((f) => f.slug))
  const db = (await dbPublishedPosts())
    .filter((p) => !fileSlugs.has(p.slug))
    .map<BlogEntry>((p) => ({
      slug: p.slug,
      title: p.title,
      excerpt: p.excerpt ?? '',
      category: p.category ?? 'General',
      date: p.publishedAt ?? p.updatedAt,
      updated: p.updatedAt,
      image: p.featuredImage ?? undefined,
      imageAlt: p.featuredImageAlt ?? undefined,
      draft: false,
      source: 'db',
    }))
  return [...files, ...db].sort((a, b) => b.date.getTime() - a.date.getTime())
}

/** What the blog index shows in this build (drafts only in development and previews). */
export const visibleBlogEntries = () => entries(visibleArticles())

/** Published entries only, for the sitemap and feed. */
export const publishedBlogEntries = () => entries(publishedArticles())
