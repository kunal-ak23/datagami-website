import Link from "next/link"
import Image from "next/image"

interface BlogCardProps {
  title: string
  category: string
  excerpt: string
  date: string
  slug: string
  imageAlt?: string
  imageSrc?: string
}

export function BlogCard({
  title,
  category,
  excerpt,
  date,
  slug,
  imageSrc,
  imageAlt,
}: BlogCardProps) {
  return (
    <Link
      href={`/blog/${slug}`}
      className="block glass-card dark:liquid-glass rounded-xl overflow-hidden hover:shadow-brand-lg transition-all duration-300 cursor-pointer"
    >
      {imageSrc && (
        <Image
          src={imageSrc}
          alt={imageAlt || title}
          width={640}
          height={360}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="w-full aspect-video object-cover"
        />
      )}
      <div className="p-6">
        <div className="flex items-center gap-3 mb-3">
          <span className="inline-flex px-3 py-1 rounded-full bg-brand/10 text-brand text-xs font-medium">
            {category}
          </span>
          <span className="text-xs text-muted-brand">{date}</span>
        </div>
        <h3 className="text-lg font-semibold text-dark mb-2">{title}</h3>
        <p className="text-sm text-muted-brand line-clamp-2">{excerpt}</p>
      </div>
    </Link>
  )
}
