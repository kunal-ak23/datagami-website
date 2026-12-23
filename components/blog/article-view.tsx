import Link from "next/link"
import Image from "next/image"
import Breadcrumbs from "@/components/layout/breadcrumbs"
import { CTASection } from "@/components/sections/cta-section"
import type { Article } from "@/lib/articles"
import { CLUSTERS, getArticle } from "@/lib/articles"
import { getPage } from "@/lib/data/pages"
import { absUrl, breadcrumbJsonLd, graph, jsonLd, ORG_ID, webPageId, webPageJsonLd, WEBSITE_ID } from "@/lib/seo"

const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("en-IN", { year: "numeric", month: "long", day: "numeric", timeZone: "Asia/Kolkata" }).format(
    new Date(`${iso}T00:00:00+05:30`),
  )

/** A file-based article (content/articles) with its WebPage, BreadcrumbList and Article nodes. */
export function ArticleView({ article }: { article: Article }) {
  const pillar = getPage(article.pillar)
  const cluster = CLUSTERS[article.cluster]
  const schema = graph(
    webPageJsonLd({
      path: article.path,
      name: `${article.title} | Datagami`,
      description: article.description,
      datePublished: article.published,
      dateModified: article.updated,
      image: article.image,
    }),
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blog" },
      { name: article.title, path: article.path },
    ]),
    {
      "@type": "Article",
      "@id": `${absUrl(article.path)}#article`,
      headline: article.title,
      description: article.description,
      image: [absUrl(article.image)],
      datePublished: article.published,
      dateModified: article.updated,
      inLanguage: "en-IN",
      ...(cluster ? { articleSection: cluster.name } : {}),
      wordCount: article.words,
      // The author is the organisation until named authors are agreed.
      author: { "@id": ORG_ID },
      publisher: { "@id": ORG_ID },
      isPartOf: { "@id": WEBSITE_ID },
      mainEntityOfPage: { "@id": webPageId(article.path) },
      ...(pillar?.about ? { about: { "@id": pillar.about } } : {}),
      ...(article.sources.length ? { citation: article.sources } : {}),
    },
  )
  const related = article.related
    .map((p) => {
      const page = getPage(p)
      if (page) return { href: p, label: page.name }
      const other = p.startsWith("/blog/") ? getArticle(p.slice(6)) : undefined
      return other ? { href: p, label: other.title } : null
    })
    .filter((x): x is { href: string; label: string } => !!x)

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Blog", href: "/blog" }, { label: article.title }]} />

        {article.status === "draft" && (
          <p role="note" className="mt-4 rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900">
            Draft for review. This article is not published: it is hidden on the live site and marked noindex.
          </p>
        )}

        <header className="mb-8 mt-6">
          {cluster && (
            <span className="inline-flex px-3 py-1 rounded-full bg-brand/10 text-dark text-xs font-medium mb-4">
              {cluster.name}
            </span>
          )}
          <h1 className="text-3xl sm:text-4xl font-bold text-dark mb-4 leading-tight">{article.title}</h1>
          <p className="text-lg text-body leading-relaxed mb-4">{article.description}</p>
          <p className="text-sm text-muted-brand">
            By Datagami ·{" "}
            <time dateTime={article.published}>{formatDate(article.published)}</time>
            {article.updated !== article.published && (
              <>
                {" "}
                · Updated <time dateTime={article.updated}>{formatDate(article.updated)}</time>
              </>
            )}
          </p>
        </header>

        <figure className="mb-10">
          <Image
            src={article.image}
            alt={article.imageAlt}
            width={1536}
            height={1024}
            sizes="(max-width: 768px) 100vw, 768px"
            priority
            className="w-full rounded-xl object-cover aspect-[3/2]"
          />
          {article.imageCaption && <figcaption className="mt-3 text-sm text-muted-brand">{article.imageCaption}</figcaption>}
        </figure>

        <div
          className="article-body prose prose-lg dark:prose-invert max-w-none prose-headings:text-dark prose-headings:scroll-mt-24 prose-p:text-body prose-li:text-body prose-a:text-dark prose-a:underline prose-a:decoration-brand prose-a:decoration-2 prose-a:underline-offset-2 prose-img:rounded-xl"
          dangerouslySetInnerHTML={{ __html: article.html }}
        />

        {related.length > 0 && (
          <aside className="mt-12 pt-8 border-t border-border-custom" aria-labelledby="keep-reading">
            <h2 id="keep-reading" className="text-xl font-bold text-dark mb-4">
              Keep reading
            </h2>
            <ul className="space-y-2">
              {related.map((r) => (
                <li key={r.href}>
                  <Link href={r.href} className="text-dark underline decoration-brand decoration-2 underline-offset-2 hover:text-brand">
                    {r.label}
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        )}

        <div className="mt-10">
          <Link href="/blog" className="inline-flex items-center gap-2 text-dark font-medium hover:underline">
            &larr; Back to Blog
          </Link>
        </div>
      </article>
      <CTASection
        title="Talk to Datagami"
        description="Tell us what your institution or team is planning, and we will suggest where to start."
        buttonText="Contact us"
        buttonHref="/contact"
        variant="dark"
      />
    </>
  )
}
