import Link from "next/link"
import { ChevronRight } from "lucide-react"

interface BreadcrumbItem {
  label: string
  href?: string
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[]
}

export default function Breadcrumbs({ items }: BreadcrumbsProps) {
  // BreadcrumbList structured data comes from components/seo/page-graph.tsx (registered pages) and the
  // blog pages, so it always ends with the current URL. This component renders only the visible trail.
  return (
    <nav aria-label="Breadcrumb" className="py-4">
      <ol className="flex flex-wrap items-center gap-1 text-sm text-muted-brand">
        {items.map((item, i) => {
          const isLast = i === items.length - 1

          return (
            <li key={i} className="flex items-center gap-1">
              {i > 0 && (
                <ChevronRight size={16} className="text-muted-brand" />
              )}
              {isLast || !item.href ? (
                <span className="text-muted-brand">{item.label}</span>
              ) : (
                <Link
                  href={item.href}
                  className="text-brand hover:underline"
                >
                  {item.label}
                </Link>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
