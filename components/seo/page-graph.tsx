'use client'

import { usePathname } from 'next/navigation'
import { getPage, trail } from '@/lib/data/pages'
import { breadcrumbJsonLd, graph, jsonLd, webPageJsonLd } from '@/lib/seo'

/**
 * The WebPage and BreadcrumbList nodes for every page in lib/data/pages.ts, rendered from the root layout so
 * no registered page is left without them. Blog pages render their own.
 */
export function PageGraph() {
  const pathname = usePathname() ?? '/'
  const path = pathname === '/' ? '/' : pathname.replace(/\/$/, '')
  const page = getPage(path)
  if (!page) return null
  const nodes: object[] = [
    webPageJsonLd({
      path,
      name: path === '/' ? 'Datagami' : `${page.name} | Datagami`,
      type: page.type,
      description: page.summary,
      dateModified: page.updated,
      about: page.about,
    }),
  ]
  if (path !== '/') nodes.push(breadcrumbJsonLd(trail(path)))
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(graph(...nodes)) }} />
}
