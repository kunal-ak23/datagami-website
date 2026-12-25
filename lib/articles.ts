import fs from 'node:fs'
import path from 'node:path'
import { renderMarkdown } from '@/lib/markdown'

/**
 * File-based articles in content/articles/*.md, shown at /blog alongside the posts written in the admin
 * editor (database). Use files for long, sourced guides that go through review in git.
 *
 * Frontmatter is a block of `key: value` lines between `---` fences; lists use " | " between items.
 * An article is public only when `status: published`. Drafts are left out of the blog index, the sitemap,
 * the feed and /llms.txt, and their pages return 404 in production. They can be read in `npm run dev`, in
 * Vercel preview deployments, or in a local build with SHOW_DRAFTS=1, always with a draft banner and
 * `noindex`.
 */

export type ArticleStatus = 'draft' | 'published'

export type Article = {
  slug: string
  path: string
  title: string
  description: string
  status: ArticleStatus
  /** ISO date first published; for drafts, the date the draft was written. */
  published: string
  /** ISO date of the last change to the article's content. */
  updated: string
  cluster: string
  /** The service page this article supports; linked in the text and used for the breadcrumb. */
  pillar: string
  image: string
  imageAlt: string
  imageCaption?: string
  related: string[]
  /** Primary sources linked in the text (absolute URLs), for Article schema `citation`. */
  sources: string[]
  body: string
  html: string
  words: number
}

const DIR = path.join(process.cwd(), 'content/articles')

export const showDrafts =
  process.env.NODE_ENV === 'development' || process.env.SHOW_DRAFTS === '1' || process.env.VERCEL_ENV === 'preview'

function parseFrontmatter(raw: string, file: string): { data: Record<string, string>; body: string } {
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/)
  if (!m) throw new Error(`${file}: missing frontmatter`)
  const data: Record<string, string> = {}
  for (const line of m[1].split('\n')) {
    if (!line.trim() || line.trim().startsWith('#')) continue
    const i = line.indexOf(':')
    if (i < 0) throw new Error(`${file}: bad frontmatter line "${line}"`)
    data[line.slice(0, i).trim()] = line.slice(i + 1).trim()
  }
  return { data, body: m[2] }
}

const list = (v?: string) => (v ? v.split(' | ').map((s) => s.trim()).filter(Boolean) : [])

const REQUIRED = ['title', 'description', 'status', 'published', 'updated', 'cluster', 'pillar', 'image', 'imageAlt']

function load(file: string): Article {
  const raw = fs.readFileSync(path.join(DIR, file), 'utf8')
  const { data, body } = parseFrontmatter(raw, file)
  for (const k of REQUIRED) if (!data[k]) throw new Error(`${file}: frontmatter needs "${k}"`)
  if (data.status !== 'draft' && data.status !== 'published') throw new Error(`${file}: status must be draft or published`)
  const slug = file.replace(/\.md$/, '')
  const prose = body.split(/^## Sources\s*$/m)[0]
  return {
    slug,
    path: `/blog/${slug}`,
    title: data.title,
    description: data.description,
    status: data.status,
    published: data.published,
    updated: data.updated,
    cluster: data.cluster,
    pillar: data.pillar,
    image: data.image,
    imageAlt: data.imageAlt,
    imageCaption: data.imageCaption,
    related: list(data.related),
    sources: list(data.sources),
    body,
    html: renderMarkdown(body),
    words: (prose.replace(/<[^>]+>|\]\([^)]*\)/g, ' ').match(/\w+/g) ?? []).length,
  }
}

let cache: Article[] | null = null

/** Every article, drafts included, newest first. */
export function allArticles(): Article[] {
  if (!cache) {
    const files = fs.existsSync(DIR) ? fs.readdirSync(DIR).filter((f) => f.endsWith('.md')) : []
    cache = files.map(load).sort((a, b) => b.published.localeCompare(a.published) || a.title.localeCompare(b.title))
    if (!showDrafts) {
      // A published article may link to one that is still a draft. In production that page would 404,
      // so the link becomes plain text until the other article is published too.
      const drafts = new Set(cache.filter((a) => a.status === 'draft').map((a) => a.path))
      for (const a of cache) {
        a.html = a.html.replace(/<a href="(\/blog\/[^"#]+)(#[^"]*)?"[^>]*>([\s\S]*?)<\/a>/g, (link, href, _hash, text) =>
          drafts.has(href) ? text : link,
        )
      }
    }
  }
  return cache
}

/** Articles a reader may see in this build: published ones, plus drafts in development or preview. */
export function visibleArticles(): Article[] {
  return allArticles().filter((a) => a.status === 'published' || showDrafts)
}

/** Only published articles: the sitemap, feed and /llms.txt use these whatever the environment. */
export function publishedArticles(): Article[] {
  return allArticles().filter((a) => a.status === 'published')
}

export function getArticle(slug: string): Article | undefined {
  return visibleArticles().find((a) => a.slug === slug)
}

/** Cluster ids used in article frontmatter, with the pillar page each cluster supports. */
export const CLUSTERS: Record<string, { name: string; pillar: string }> = {
  'tech-degrees': { name: 'Technology degree programmes', pillar: '/services/education/techlearn' },
  'finance-degrees': { name: 'Finance and BFSI degree programmes', pillar: '/services/education/finlearn' },
  skills: { name: 'Skill courses and clinical research', pillar: '/services/education/short-term-courses' },
  platforms: { name: 'Campus platforms', pillar: '/services/products/edudron' },
  hiring: { name: 'Hiring and placement', pillar: '/services/hiring/talent-acquisition' },
}
