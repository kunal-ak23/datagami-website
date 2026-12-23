import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { notFound } from "next/navigation"
import { prisma } from "@/lib/db"
import { TipTapRenderer } from "@/components/tiptap-renderer"
import Breadcrumbs from "@/components/layout/breadcrumbs"
import { ArticleView } from "@/components/blog/article-view"
import { getArticle } from "@/lib/articles"
import { absUrl, breadcrumbJsonLd, graph, jsonLd, ORG_ID, webPageId, webPageJsonLd, WEBSITE_ID } from "@/lib/seo"

export const dynamic = "force-dynamic"

/** A database post by slug; a database error is logged and treated as "not found". */
async function findPost(slug: string) {
  try {
    return await prisma.blogPost.findUnique({
      where: { slug },
      include: { author: { select: { name: true } } },
    })
  } catch (error) {
    console.error("Unable to load blog post from the database:", error)
    return null
  }
}

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const article = getArticle(slug)
  if (article) {
    const url = absUrl(article.path)
    return {
      title: article.title,
      description: article.description,
      alternates: { canonical: url },
      // Drafts are visible only in development and previews, and are never indexed.
      ...(article.status === "draft" ? { robots: { index: false, follow: false } } : {}),
      openGraph: {
        type: "article",
        title: article.title,
        description: article.description,
        url,
        publishedTime: article.published,
        modifiedTime: article.updated,
        authors: ["Datagami"],
        images: [{ url: article.image, width: 1536, height: 1024, alt: article.imageAlt }],
      },
      twitter: { card: "summary_large_image", title: article.title, description: article.description, images: [article.image] },
    }
  }
  const post = await findPost(slug)

  if (!post || post.status !== "PUBLISHED") {
    return { title: "Post Not Found" }
  }

  const url = `https://www.datagami.in/blog/${slug}`
  const description = post.metaDescription || post.excerpt || undefined
  const image = post.ogImage || post.featuredImage || "/images/hero/hero-students-collaborating.png"

  return {
    title: post.metaTitle || post.title,
    description,
    authors: [{ name: post.authorName || post.author.name }],
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "article",
      title: post.metaTitle || post.title,
      description,
      url,
      publishedTime: post.publishedAt?.toISOString(),
      modifiedTime: post.updatedAt.toISOString(),
      authors: [post.authorName || post.author.name],
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: post.metaTitle || post.title,
      description,
      images: [image],
    },
  }
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params
  const article = getArticle(slug)
  if (article) return <ArticleView article={article} />

  const post = await findPost(slug)

  if (!post || post.status !== "PUBLISHED") {
    notFound()
  }

  const publishedDate = post.publishedAt
    ? new Intl.DateTimeFormat("en-IN", {
        year: "numeric",
        month: "long",
        day: "numeric",
        timeZone: "Asia/Kolkata",
      }).format(post.publishedAt)
    : null

  const updatedDate = new Intl.DateTimeFormat("en-IN", {
    year: "numeric", month: "long", day: "numeric", timeZone: "Asia/Kolkata",
  }).format(post.updatedAt)

  const path = `/blog/${slug}`
  const image = post.ogImage || post.featuredImage
    ? new URL(post.ogImage || post.featuredImage!, "https://www.datagami.in").toString()
    : "https://www.datagami.in/images/hero/hero-students-collaborating.png"
  const articleSchema = graph(
    webPageJsonLd({
      path,
      name: `${post.metaTitle || post.title} | Datagami`,
      description: post.metaDescription || post.excerpt || undefined,
      datePublished: post.publishedAt?.toISOString(),
      dateModified: post.updatedAt.toISOString(),
      image,
    }),
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blog" },
      { name: post.title, path },
    ]),
    {
      "@type": post.schemaType || "Article",
      "@id": `${absUrl(path)}#article`,
      headline: post.title,
      description: post.metaDescription || post.excerpt,
      image,
      mainEntityOfPage: { "@id": webPageId(path) },
      isPartOf: { "@id": WEBSITE_ID },
      author: {
        "@type": "Person",
        name: post.authorName || post.author.name,
        ...(post.authorRole ? { jobTitle: post.authorRole } : {}),
      },
      datePublished: post.publishedAt?.toISOString(),
      dateModified: post.updatedAt.toISOString(),
      publisher: { "@id": ORG_ID },
    },
  )


  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(articleSchema) }}
      />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Blog", href: "/blog" },
            { label: post.title },
          ]}
        />

        {/* Header */}
        <header className="mb-10 mt-6">
          {post.category && (
            <span className="inline-flex px-3 py-1 rounded-full bg-brand/10 text-brand text-xs font-medium mb-4">
              {post.category}
            </span>
          )}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-dark mb-4 leading-tight">
            {post.title}
          </h1>
          <div className="flex items-center gap-3 text-sm text-muted-brand">
            <span>By {post.authorName || post.author.name}{post.authorRole && <span className="block text-xs mt-1">{post.authorRole}</span>}</span>
            {publishedDate && (
              <>
                <span aria-hidden="true">|</span>
                <time dateTime={post.publishedAt?.toISOString()}>
                  {publishedDate}
                </time>
              </>
            )}
          </div>
          {publishedDate && updatedDate !== publishedDate && (
            <p className="mt-3 text-xs text-muted-brand">
              Updated <time dateTime={post.updatedAt.toISOString()}>{updatedDate}</time>
            </p>
          )}
        </header>

        {/* Featured Image */}
        {post.featuredImage && (
          <figure className="mb-10">
            <Image
              src={post.featuredImage}
              alt={post.featuredImageAlt || post.title}
              width={1600}
              height={900}
              sizes="(max-width: 896px) 100vw, 896px"
              priority
              className="w-full rounded-xl object-cover aspect-video"
            />
            {post.imageCaption && <figcaption className="mt-3 text-sm text-muted-brand">{post.imageCaption}</figcaption>}
          </figure>
        )}

        {/* Content */}
        <TipTapRenderer content={post.content} />

        {/* Back to Blog */}
        <div className="mt-12 pt-8 border-t border-border-custom">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-brand font-medium hover:underline"
          >
            &larr; Back to Blog
          </Link>
        </div>
      </article>
    </>
  )
}
