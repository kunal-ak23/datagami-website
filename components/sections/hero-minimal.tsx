import { HeroShell, heroHeading } from "@/components/sections/hero-shell"

interface HeroMinimalProps {
  heading: string
  subtitle?: string
}

export function HeroMinimal({ heading, subtitle }: HeroMinimalProps) {
  return (
    <HeroShell>
      <h1 className={heroHeading}>{heading}</h1>
      {subtitle && <p className="text-lg leading-relaxed text-muted-brand">{subtitle}</p>}
    </HeroShell>
  )
}
