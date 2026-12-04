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
  searchParams: Promise<{ category?: string }>
}

export default async function GalleryPage({ searchParams }: PageProps) {
  const { category } = await searchParams
  const activeCategory = category || "All"

  const dbItems = await prisma.galleryItem.findMany({
    orderBy: { sortOrder: "asc" },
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
  const items =
    activeCategory === "All"
      ? allItems
      : allItems.filter((item) => item.category === activeCategory)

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
        <section className="pb-16">
          {items.length > 0 ? (
            <GalleryLightbox items={items} />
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
