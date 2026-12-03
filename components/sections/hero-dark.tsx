import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { HeroShell, heroButton, heroHeading, heroText } from "@/components/sections/hero-shell"

interface HeroDarkProps {
  heading: string
  subtitle?: string
  accentColor?: string
  stats?: Array<{ value: string; label: string }>
  badgeText?: string
  ctaText?: string
  ctaHref?: string
  backgroundImage?: string
  align?: "left" | "center"
  logoSrc?: string
  logoAlt?: string
}

export function HeroDark({
  heading,
  subtitle,
  accentColor = "text-brand",
  stats,
  badgeText,
  ctaText,
  ctaHref,
  backgroundImage,
  logoSrc,
  logoAlt,
}: HeroDarkProps) {
  return (
    <HeroShell image={backgroundImage} stats={stats}>
      {logoSrc && (
        <div className="mb-6 inline-block bg-white p-3 border border-border-custom">
          <img src={logoSrc} alt={logoAlt || ""} className="h-16 w-auto block" />
        </div>
      )}
      {badgeText && (
        <p className={`${accentColor} text-sm font-semibold mb-4 tracking-wide uppercase`}>{badgeText}</p>
      )}
      <h1 className={heroHeading}>{heading}</h1>
      {subtitle && <p className={heroText}>{subtitle}</p>}
      {ctaText && ctaHref && (
        <Link href={ctaHref} className={heroButton}>
          {ctaText}
          <ArrowRight className="size-5" />
        </Link>
      )}
    </HeroShell>
  )
}
