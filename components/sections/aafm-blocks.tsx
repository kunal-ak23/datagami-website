import Link from "next/link"
import { ArrowRight, CheckCircle } from "lucide-react"
import { FadeIn } from "@/components/motion/fade-in"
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
    <section className="relative bg-[#1A1A1A] overflow-hidden">
      <picture>
        <source media="(max-width: 767px)" srcSet={image.replace(".jpg", "-mobile.jpg")} />
        <img src={image} alt="" fetchPriority="high" className="absolute inset-0 w-full h-full object-cover" />
      </picture>
      <div className="absolute inset-0 bg-[#1A1A1A]/75 md:bg-transparent md:bg-gradient-to-r md:from-[#1A1A1A] md:via-[#1A1A1A]/70 md:to-[#1A1A1A]/20" />
      <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#1A1A1A] to-transparent" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
        <div className="max-w-3xl">
          <span className="inline-block text-brand border border-current/30 text-sm font-semibold px-4 py-1.5 rounded-full mb-6">{badge}</span>
          <h1 className="text-4xl sm:text-5xl font-bold leading-tight text-white mb-6">{heading}</h1>
          <p className="text-lg md:text-xl leading-relaxed text-white/80 mb-8">{subtitle}</p>
          <Link href="/contact" className="inline-flex items-center gap-2 bg-brand text-[#1A1A1A] px-8 py-3 rounded-full font-semibold hover:bg-brand-dark transition-colors">
            Partner with Us <ArrowRight className="size-5" />
          </Link>
        </div>
        <div className="mt-16 pt-8 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="text-3xl md:text-4xl font-bold text-brand">{s.value}</p>
              <p className="text-sm text-white/70 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Block({ title, description, shaded, children }: {
  title: string
  description?: string
  shaded?: boolean
  children: React.ReactNode
}) {
  return (
    <section className={`py-16 ${shaded ? "bg-gray-50 dark:bg-gray-900" : ""}`}>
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
