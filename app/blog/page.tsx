import type { Metadata } from "next"
import Link from "next/link"
import { HeroMinimal } from "@/components/sections/hero-minimal"
import Breadcrumbs from "@/components/layout/breadcrumbs"
import { BlogCard } from "@/components/cards/blog-card"
import { visibleBlogEntries } from "@/lib/blog-posts"
import { breadcrumbJsonLd, graph, jsonLd, webPageJsonLd } from "@/lib/seo"

import { FadeIn } from "@/components/motion/fade-in"
import { StaggerChildren, StaggerItem } from "@/components/motion/stagger-children"

export const dynamic = "force-dynamic"

const description =
  "Articles from Datagami for universities and employers in India: degree-integrated programmes, skill courses, campus platforms, placements and hiring."

export const metadata: Metadata = {
  title: "Higher Education & EdTech Insights",
  description,
  alternates: {
    canonical: "https://www.datagami.in/blog",
  },
  openGraph: {
    title: "Datagami Blog: Higher Education, Skills and Hiring",
    description,
    images: ["/images/hero/hero-students-collaborating.png"],
  },
}

const pageGraph = graph(
  webPageJsonLd({ path: "/blog", name: "Blog | Datagami", type: "CollectionPage", description }),
  breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
  ]),
)

const categories = ["All", "Technology", "Education", "Finance", "Careers"] as const

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(date)
}

export default async function BlogPage() {
  const posts = await visibleBlogEntries()
  const featuredPost = posts[0] ?? null
  const gridPosts = posts.slice(1)

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(pageGraph) }} />
      <HeroMinimal image="/images/site/blog-desktop.jpg"
        heading="Blog"
        subtitle="Insights on education technology and digital transformation"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Blog" },
          ]}
        />

        {/* Category Filters */}
        <section className="py-8">
          <FadeIn>
            <div className="flex flex-wrap gap-3">
              {categories.map((cat) => (
                <button
                  key={cat}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                    cat === "All"
                      ? "bg-brand text-dark"
                      : "bg-gray-100 dark:bg-gray-800 text-muted-brand hover:bg-gray-200 dark:hover:bg-gray-700"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </FadeIn>
        </section>

        {/* Featured Post */}
        {featuredPost ? (
          <section className="pb-12">
            <FadeIn>
              <Link
                href={`/blog/${featuredPost.slug}`}
                className="block rounded-xl border border-border-custom overflow-hidden hover:shadow-lg transition-shadow duration-200 md:flex"
              >
                <div className="md:w-1/2">
                  <img
                    src={featuredPost.image || "/images/blog/future-edtech.png"}
                    alt={featuredPost.imageAlt || featuredPost.title}
                    width={640}
                    height={360}
                    className="w-full h-full object-cover aspect-video md:aspect-auto md:min-h-[280px]"
                  />
                </div>

                <div className="p-8 md:w-1/2 flex flex-col justify-center">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="inline-flex px-3 py-1 rounded-full bg-brand/10 text-brand text-xs font-medium">
                      {featuredPost.category}
                    </span>
                    <span className="text-xs text-muted-brand">{formatDate(featuredPost.date)}</span>
                    {featuredPost.draft && (
                      <span className="inline-flex px-2 py-0.5 rounded bg-amber-100 text-amber-900 text-xs font-semibold">Draft</span>
                    )}
                  </div>
                  <h2 className="text-2xl font-bold text-dark mb-3">
                    {featuredPost.title}
                  </h2>
                  <p className="text-body leading-relaxed">{featuredPost.excerpt}</p>
                </div>
              </Link>
            </FadeIn>
          </section>
        ) : (
          <section className="pb-12">
            <p className="text-body">New articles are on the way. In the meantime, see our <Link href="/services" className="text-brand hover:underline">services</Link>.</p>
          </section>
        )}

        {/* Blog Grid */}
        <section className="pb-16">
          <StaggerChildren className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {gridPosts.map((post) => (
              <StaggerItem key={post.slug}>
                <BlogCard
                  title={post.draft ? `[Draft] ${post.title}` : post.title}
                  category={post.category}
                  excerpt={post.excerpt}
                  date={formatDate(post.date)}
                  slug={post.slug}
                  imageSrc={post.image}
                  imageAlt={post.imageAlt}
                />
              </StaggerItem>
            ))}
          </StaggerChildren>
        </section>
      </div>
    </>
  )
}
