import type { ReactNode } from "react"

// Stops a device downloading the photo meant for the other screen size.
const EMPTY = "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=="

interface HeroShellProps {
  children: ReactNode
  /** Desktop photo named "*-desktop.jpg". The matching "*-mobile.jpg" is used on phones. */
  image?: string
  stats?: Array<{ value: string; label: string }>
}

/** Shared page opening. Wide screens put text over the photo's plain left side; small screens stack. */
export function HeroShell({ children, image, stats }: HeroShellProps) {
  return (
    <section className="bg-alt border-b border-border-custom">
      <div className="relative">
        {image && (
          <div className="hidden lg:block absolute inset-0">
            <picture>
              <source media="(max-width: 1023px)" srcSet={EMPTY} />
              <img src={image} alt="" fetchPriority="high" className="w-full h-full object-cover object-right" />
            </picture>
            <div className="absolute inset-0 bg-gradient-to-r from-alt from-38% to-transparent to-62%" />
          </div>
        )}
        <div
          className={`relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 ${
            image ? "lg:min-h-[600px] lg:flex lg:items-center" : ""
          }`}
        >
          <div className={image ? "lg:w-[38%]" : "max-w-3xl"}>{children}</div>
        </div>
      </div>
      {image && (
        <picture>
          <source media="(min-width: 1024px)" srcSet={EMPTY} />
          <img
            src={image.replace("-desktop", "-mobile")}
            alt=""
            className="block lg:hidden w-full aspect-[5/4] object-cover object-bottom"
          />
        </picture>
      )}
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

export const heroHeading = "text-4xl xl:text-5xl leading-tight text-dark mb-5"
export const heroText = "text-lg leading-relaxed text-body mb-8"
export const heroButton =
  "inline-flex items-center gap-2 bg-brand text-[#20211F] px-7 py-3 font-semibold hover:bg-brand-dark transition-colors"
