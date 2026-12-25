/**
 * npm run seo:dates
 * Prints, for every page in lib/data/pages.ts, the date of the last commit that touched the page file or a
 * lib/data file it imports, next to the `updated` date in the registry. Use it when a content change lands to
 * decide whether `updated` should move. (Refactor-only commits should not move it.)
 */
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { PAGES } from '../lib/data/pages'

const root = process.cwd()
for (const p of PAGES) {
  const aafm = p.path.startsWith('/services/education/aafm/')
  const file = path.join('app', aafm ? 'services/education/aafm/[slug]' : p.path === '/' ? '' : p.path, 'page.tsx')
  const src = fs.readFileSync(path.join(root, file), 'utf8')
  const deps = [...src.matchAll(/@\/lib\/data\/([a-z-]+)/g)].map((m) => `lib/data/${m[1]}.ts`).filter((f) => fs.existsSync(f))
  const git = execFileSync('git', ['log', '-1', '--format=%cs', '--', file, ...deps], { encoding: 'utf8' }).trim()
  const flag = git && git > p.updated ? '  <- newer commit; check whether the visible content changed' : ''
  console.log(`${p.updated}  git ${git || 'uncommitted'}  ${p.path}${flag}`)
}
