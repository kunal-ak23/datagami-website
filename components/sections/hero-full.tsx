import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { HeroShell, heroButton, heroHeading, heroText } from "@/components/sections/hero-shell"

interface HeroFullProps {
  heading: string
  subtitle?: string
  ctaText?: string
  ctaHref?: string
  backgroundImage?: string
  backgroundColor?: string
  light?: boolean
}

export function HeroFull({
  heading,
  subtitle,
  ctaText,
  ctaHref,
  backgroundImage,
}: HeroFullProps) {
  return (
    <HeroShell image={backgroundImage}>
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
