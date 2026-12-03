import Link from "next/link"
import { ArrowRight, CheckCircle } from "lucide-react"
import { FadeIn } from "@/components/motion/fade-in"
import { HeroShell, heroButton, heroHeading, heroText } from "@/components/sections/hero-shell"
import { SectionHeader } from "@/components/sections/section-header"

export const aafmCard = "glass-card dark:liquid-glass rounded-xl p-6 h-full"

export function AafmHero({ badge, heading, subtitle, image, stats }: {
  badge: string
  heading: string
  subtitle: string
  image: string
  stats: { value: string; label: string }[]
}) {
  return (
    <HeroShell image={image} mobileImage={image.replace(".jpg", "-mobile.jpg")} stats={stats}>
      <p className="text-brand text-sm font-semibold mb-4">{badge}</p>
      <h1 className={heroHeading}>{heading}</h1>
      <p className={heroText}>{subtitle}</p>
      <Link href="/contact" className={heroButton}>
        Partner with Us <ArrowRight className="size-5" />
      </Link>
    </HeroShell>
  )
}

export function Block({ title, description, shaded, children }: {
  title: string
  description?: string
  shaded?: boolean
  children: React.ReactNode
}) {
  return (
    <section className={`py-16 ${shaded ? "bg-alt" : ""}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeader title={title} description={description} />
          {children}
        </FadeIn>
      </div>
    </section>
  )
}

export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((i) => (
        <li key={i} className="flex items-start gap-2">
          <CheckCircle className="size-4 text-brand shrink-0 mt-0.5" />
          <span className="text-sm text-dark">{i}</span>
        </li>
      ))}
    </ul>
  )
}

export function InfoCards({ items, columns = "sm:grid-cols-2 lg:grid-cols-4" }: {
  items: { title: string; detail: string; label?: string }[]
  columns?: string
}) {
  return (
    <div className={`grid gap-5 ${columns}`}>
      {items.map((i) => (
        <div key={i.title} className={aafmCard}>
          {i.label && <p className="text-sm font-bold text-brand mb-2">{i.label}</p>}
          <h3 className="text-base font-semibold text-dark">{i.title}</h3>
          {i.detail && <p className="text-sm text-muted-brand mt-1">{i.detail}</p>}
        </div>
      ))}
    </div>
  )
}
