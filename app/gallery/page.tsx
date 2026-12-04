import type { Metadata } from "next"
import Link from "next/link"
import { HeroMinimal } from "@/components/sections/hero-minimal"
import Breadcrumbs from "@/components/layout/breadcrumbs"
import { prisma } from "@/lib/db"
import { isAvailableGalleryMedia } from "@/lib/gallery-media"
import instagramGallery from "@/lib/data/instagram-gallery.json"
import { GalleryLightbox, type GalleryMediaItem } from "@/components/gallery/gallery-lightbox"

import { FadeIn } from "@/components/motion/fade-in"

export const dynamic = "force-dynamic"

const PAGE_SIZE = 12

export const metadata: Metadata = {
  title: "University Partnerships, Events & Campus Gallery",
  description:
    "See Datagami's university partnerships, IBM ICE collaborations, student events, corporate training sessions and industry celebrations.",
  alternates: {
    canonical: "https://www.datagami.in/gallery",
  },
  openGraph: {
    title: "Gallery - Events, Partnerships & Campus Life at Datagami",
    description:
      "Explore photos and videos from Datagami's university partnerships, IBM ICE collaborations, student events, corporate training sessions, and industry celebrations.",
    images: ["/images/hero/hero-students-collaborating.png"],
  },
}

interface PageProps {
  searchParams: Promise<{ category?: string; page?: string }>
}

export default async function GalleryPage({ searchParams }: PageProps) {
  const { category, page } = await searchParams
  const activeCategory = category || "All"

  const dbItems = await prisma.galleryItem.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }, { id: "asc" }],
  })

  // Only publish records with usable event media. An empty database should
  // show an empty gallery, never invented events or stock-photo placeholders.
  const normalizedItems = await Promise.all(dbItems.map(async (item) => {
    if (!(await isAvailableGalleryMedia(item.mediaUrl))) return null
    const hasThumbnail = item.thumbnailUrl
      ? await isAvailableGalleryMedia(item.thumbnailUrl)
      : false
    if (item.mediaType === "VIDEO" && !hasThumbnail) return null
    const source = instagramGallery.find((entry) => entry.mediaUrl === item.mediaUrl)
    return {
      id: item.id,
      title: item.title,
      category: item.category,
      mediaType: item.mediaType,
      src: item.mediaUrl,
      thumbnail: hasThumbnail ? item.thumbnailUrl! : item.mediaUrl,
      alt: item.altText || item.title,
      aspect: "4/3",
      description: item.description || undefined,
      sourceUrl: source?.sourceUrl,
      postedOn: source?.postedOn,
      preserveImage: Boolean(source),
    } satisfies GalleryMediaItem
  }))
  const allItems = normalizedItems.filter((item) => item !== null)

  // Derive filters from the records that can actually be displayed.
  const categories = ["All", ...Array.from(new Set(allItems.map((i) => i.category)))]

  // Filter by category if not "All"
  const filteredItems =
    activeCategory === "All"
      ? allItems
      : allItems.filter((item) => item.category === activeCategory)

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / PAGE_SIZE))
  const requestedPage = typeof page === "string" && /^[1-9]\d*$/.test(page) ? Number(page) : 1
  const currentPage = Math.min(Number.isSafeInteger(requestedPage) ? requestedPage : 1, totalPages)
  const start = (currentPage - 1) * PAGE_SIZE
  const items = filteredItems.slice(start, start + PAGE_SIZE)
  const pageNumbers = Array.from(new Set([1, currentPage - 1, currentPage, currentPage + 1, totalPages]))
    .filter((number) => number >= 1 && number <= totalPages)
    .sort((a, b) => a - b)
  const pageHref = (number: number) => {
    const params = new URLSearchParams()
    if (activeCategory !== "All") params.set("category", activeCategory)
    if (number > 1) params.set("page", String(number))
    return `/gallery${params.size ? `?${params.toString()}` : ""}#gallery-results`
  }
  const pageLinkClass = "inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg px-3 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"

  return (
    <>
      <HeroMinimal
        heading="Gallery"
        subtitle="Explore our events, campus, and workshops"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Gallery" },
          ]}
        />

        {/* Category Filters */}
        <section className="py-8">
          <FadeIn>
            <div className="flex flex-wrap gap-3">
              {categories.map((cat) => (
                <Link
                  key={cat}
                  href={cat === "All" ? "/gallery" : `/gallery?category=${encodeURIComponent(cat)}`}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                    cat === activeCategory
                      ? "bg-brand text-dark"
                      : "bg-gray-100 dark:bg-gray-800 text-muted-brand hover:bg-gray-200 dark:hover:bg-gray-700"
                  }`}
                >
                  {cat}
                </Link>
              ))}
            </div>
          </FadeIn>
        </section>

        {/* Gallery Grid */}
        <section id="gallery-results" className="pb-16 scroll-mt-28" aria-label="Gallery results">
          {items.length > 0 ? (
            <>
              <p className="mb-6 text-sm text-muted-brand" role="status">
                Showing {start + 1}–{start + items.length} of {filteredItems.length} posts
              </p>
              <GalleryLightbox key={`${activeCategory}:${currentPage}`} items={items} />
              {totalPages > 1 && (
                <nav aria-label="Gallery pagination" className="mt-10 flex flex-wrap items-center justify-center gap-2">
                  {currentPage > 1 ? (
                    <Link href={pageHref(currentPage - 1)} rel="prev" className={`${pageLinkClass} bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700`}>Previous</Link>
                  ) : (
                    <span aria-disabled="true" className={`${pageLinkClass} text-muted-brand opacity-50`}>Previous</span>
                  )}
                  {pageNumbers.map((number, index) => (
                    <span key={number} className="inline-flex items-center gap-2">
                      {index > 0 && number - pageNumbers[index - 1] > 1 && <span aria-hidden="true" className="px-1 text-muted-brand">…</span>}
                      <Link
                        href={pageHref(number)}
                        aria-label={`Page ${number}`}
                        aria-current={number === currentPage ? "page" : undefined}
                        className={`${pageLinkClass} ${number === currentPage ? "bg-brand text-dark" : "bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700"}`}
                      >
                        {number}
                      </Link>
                    </span>
                  ))}
                  {currentPage < totalPages ? (
                    <Link href={pageHref(currentPage + 1)} rel="next" className={`${pageLinkClass} bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700`}>Next</Link>
                  ) : (
                    <span aria-disabled="true" className={`${pageLinkClass} text-muted-brand opacity-50`}>Next</span>
                  )}
                </nav>
              )}
            </>
          ) : (
            <FadeIn>
              <p className="text-center text-muted-brand py-16">
                No items in this category yet. Check back soon.
              </p>
            </FadeIn>
          )}
        </section>
      </div>
    </>
  )
}
