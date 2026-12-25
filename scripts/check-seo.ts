/**
 * npm run check:seo
 *
 * Static checks that keep the sitemap, structured data and /llms.txt in step with the pages:
 *  1. every public page.tsx route is in lib/data/pages.ts, and every registered path has a page;
 *  2. titles and descriptions are unique and of a sensible length;
 *  3. file-based articles (content/articles) have a valid cluster and pillar, existing images,
 *     internal links that resolve, sources that are linked in the text, and no H1 in the body.
 * Exits with 1 when there are errors; warnings are printed but do not fail.
 */
import fs from 'node:fs'
import path from 'node:path'
import { PAGES } from '../lib/data/pages'
import { allArticles, CLUSTERS } from '../lib/articles'
import { aafmPrograms } from '../lib/data/aafm'

const root = process.cwd()
const errors: string[] = []
const warn: string[] = []
const SKIP = new Set(['admin', 'api', 'blog', 'llms.txt', 'sitemap.xml'])

// 1. Routes and registry.
function routes(dir: string, prefix = ''): string[] {
  const out: string[] = []
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!e.isDirectory() || SKIP.has(e.name) || e.name.startsWith('(')) continue
    const sub = path.join(dir, e.name)
    if (e.name === '[slug]' && prefix === '/services/education/aafm') {
      out.push(...aafmPrograms.map((p) => `${prefix}/${p.slug}`))
      continue
    }
    if (e.name.startsWith('[')) {
      errors.push(`Dynamic route ${prefix}/${e.name} has no rule in scripts/check-seo.ts`)
      continue
    }
    if (fs.existsSync(path.join(sub, 'page.tsx'))) out.push(`${prefix}/${e.name}`)
    out.push(...routes(sub, `${prefix}/${e.name}`))
  }
  return out
}
const appRoutes = ['/', ...routes(path.join(root, 'app'))]
const registered = new Set(PAGES.map((p) => p.path))
for (const r of appRoutes) if (!registered.has(r)) errors.push(`Route ${r} is missing from lib/data/pages.ts`)
for (const p of PAGES) if (!appRoutes.includes(p.path)) errors.push(`Registered page ${p.path} has no page.tsx`)
for (const p of PAGES) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(p.updated)) errors.push(`${p.path}: updated must be YYYY-MM-DD`)
  if (!p.summary) errors.push(`${p.path}: needs a summary for /llms.txt`)
}
if (new Set(PAGES.map((p) => p.path)).size !== PAGES.length) errors.push('lib/data/pages.ts lists a path twice')

// 2. Titles and descriptions, read from each page's static metadata (AAFM programmes from lib/data/aafm.ts).
const SUFFIX = ' | Datagami'
type Meta = { route: string; title?: string; description?: string }
const metas: Meta[] = []
for (const r of appRoutes) {
  const program = aafmPrograms.find((p) => p.href === r)
  if (program) {
    metas.push({ route: r, title: program.metaTitle, description: program.metaDescription })
    continue
  }
  const src = fs.readFileSync(path.join(root, 'app', r === '/' ? '' : r, 'page.tsx'), 'utf8')
  const block = src.match(/export const metadata[\s\S]*?\n\}\n/)?.[0] ?? ''
  // A string literal in any quote style; values built from variables are reported as "dynamic" and are
  // checked in the rendered HTML instead (scripts/audit in docs/seo/measurement.md).
  const pick = (key: string) => {
    const m = block.match(new RegExp(`\\n  ${key}:\\s*(?:\\n\\s*)?(["'\`])((?:(?!\\1)[^\\\\]|\\\\.)+)\\1\\s*,`))
    if (m && !(m[1] === '`' && m[2].includes('${'))) return m[2]
    return new RegExp(`\\n  ${key}[:,]`).test(block) ? 'dynamic' : undefined
  }
  metas.push({ route: r, title: pick('title'), description: pick('description') })
}
for (const key of ['title', 'description'] as const) {
  const seen = new Map<string, string>()
  for (const m of metas) {
    const v = m[key]
    if (!v) {
      errors.push(`${m.route}: no ${key} in its metadata`)
      continue
    }
    if (v === 'dynamic') continue
    if (seen.has(v)) errors.push(`Duplicate ${key} on ${m.route} and ${seen.get(v)}`)
    seen.set(v, m.route)
  }
}
for (const m of metas) {
  if (m.title === 'dynamic' || m.description === 'dynamic') continue
  const full = m.route === '/' || m.title?.endsWith(SUFFIX) ? m.title ?? '' : `${m.title}${SUFFIX}`
  if (full.length > 65) warn.push(`${m.route}: title is ${full.length} characters with the site name ("${full}")`)
  const d = m.description?.length ?? 0
  if (d && (d < 70 || d > 165)) warn.push(`${m.route}: description is ${d} characters`)
}

// 3. Articles.
const articles = allArticles()
const known = new Set([...appRoutes, '/blog', ...articles.map((a) => a.path)])
const titles = new Set<string>()
for (const a of articles) {
  const where = `content/articles/${a.slug}.md`
  if (!CLUSTERS[a.cluster]) errors.push(`${where}: unknown cluster "${a.cluster}"`)
  if (!registered.has(a.pillar)) errors.push(`${where}: pillar ${a.pillar} is not a registered page`)
  if (!a.body.includes(`](${a.pillar}`)) errors.push(`${where}: the text never links to its pillar ${a.pillar}`)
  if (!fs.existsSync(path.join(root, 'public', a.image))) errors.push(`${where}: image ${a.image} not found`)
  if (!a.imageAlt.startsWith('Illustrative scene:')) warn.push(`${where}: imageAlt should start "Illustrative scene:"`)
  if (titles.has(a.title)) errors.push(`${where}: duplicate title`)
  titles.add(a.title)
  if (metas.some((m) => m.title === a.title)) errors.push(`${where}: title duplicates a page title`)
  if (`${a.title}${SUFFIX}`.length > 75) warn.push(`${where}: title is ${a.title.length} characters`)
  if (a.description.length < 110 || a.description.length > 165) warn.push(`${where}: description is ${a.description.length} characters`)
  if (a.words < 900 || a.words > 1500) warn.push(`${where}: ${a.words} words (aim for 900-1,500)`)
  for (const r of a.related) if (!known.has(r)) errors.push(`${where}: related ${r} does not exist`)
  for (const m of a.body.matchAll(/\]\((\/[^)#\s]*)/g)) {
    const href = m[1].replace(/\/$/, '') || '/'
    if (!known.has(href)) errors.push(`${where}: link to ${href} does not exist`)
    const target = articles.find((o) => o.path === href)
    if (a.status === 'published' && target?.status === 'draft')
      warn.push(`${where}: links to draft ${href}; shown as plain text until that article is published`)
  }
  for (const m of a.body.matchAll(/src="(\/images\/[^"]+)"/g))
    if (!fs.existsSync(path.join(root, 'public', m[1]))) errors.push(`${where}: image ${m[1]} not found`)
  for (const m of a.body.matchAll(/<img (?![^>]*\balt=")[^>]*>/g)) errors.push(`${where}: image without alt text: ${m[0].slice(0, 60)}`)
  for (const s of a.sources) if (!a.body.includes(`](${s})`)) errors.push(`${where}: source ${s} is listed but not linked in the text`)
  for (const m of a.body.matchAll(/\]\((https?:\/\/[^)\s]+)\)/g))
    if (!a.sources.includes(m[1]) && !/datagami\.in|edudron\.com/.test(m[1])) warn.push(`${where}: external link ${m[1]} is not in sources`)
  if (/^# /m.test(a.body)) errors.push(`${where}: the body must not contain an H1 (the title is the H1)`)
  if (/\u2014/.test(a.body)) warn.push(`${where}: contains an em dash`)
}

for (const w of warn) console.warn(`warn  ${w}`)
for (const e of errors) console.error(`error ${e}`)
console.log(
  `${appRoutes.length} routes, ${PAGES.length} registered, ${articles.length} articles ` +
    `(${articles.filter((a) => a.status === 'published').length} published): ${errors.length} errors, ${warn.length} warnings`,
)
process.exit(errors.length ? 1 : 0)
