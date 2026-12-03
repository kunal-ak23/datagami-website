import type { ReactNode } from "react"

interface HeroShellProps {
  children: ReactNode
  image?: string
  mobileImage?: string
  stats?: Array<{ value: string; label: string }>
}

/** Shared page opening: text on the left, clear photo on the right. */
export function HeroShell({ children, image, mobileImage, stats }: HeroShellProps) {
  return (
    <section className="bg-alt border-b border-border-custom">
      <div className={image ? "grid lg:grid-cols-2 lg:min-h-[540px]" : ""}>
        <div
          className={
            image
              ? "self-center px-4 sm:px-6 py-14 lg:py-20 lg:pr-14 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))]"
              : "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20"
          }
        >
          <div className="max-w-3xl">{children}</div>
        </div>
        {image && (
          <div className="relative h-72 sm:h-96 lg:h-auto">
            <picture>
              {mobileImage && <source media="(max-width: 767px)" srcSet={mobileImage} />}
              <img
                src={image}
                alt=""
                fetchPriority="high"
                className="absolute inset-0 w-full h-full object-cover object-[75%_center]"
              />
            </picture>
          </div>
        )}
      </div>
      {stats && stats.length > 0 && (
        <div className="bg-background border-t border-border-custom">
          <div
            className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-2 gap-6 ${
              stats.length === 3 ? "sm:grid-cols-3" : "md:grid-cols-4"
            }`}
          >
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-heading text-3xl md:text-4xl font-semibold text-dark">{stat.value}</p>
                <p className="text-sm text-muted-brand mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}

export const heroHeading = "text-4xl md:text-5xl leading-tight text-dark mb-5"
export const heroText = "text-lg leading-relaxed text-muted-brand mb-8"
export const heroButton =
  "inline-flex items-center gap-2 bg-brand text-[#20211F] px-7 py-3 font-semibold hover:bg-brand-dark transition-colors"
