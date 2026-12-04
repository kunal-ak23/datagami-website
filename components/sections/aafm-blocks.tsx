import Image from "next/image"
import type { AafmProgram } from "@/lib/data/aafm"
import Link from "next/link"
import { ArrowRight, CheckCircle } from "lucide-react"
import { FadeIn } from "@/components/motion/fade-in"
import { HeroShell, heroButton, heroHeading, heroText } from "@/components/sections/hero-shell"
import { SectionHeader } from "@/components/sections/section-header"

export const aafmCard = "glass-card dark:liquid-glass rounded-xl p-6 h-full"

export function AafmHero({ badge, heading, subtitle, image, stats, partners }: {
  badge: string
  partners?: AafmProgram["partners"]
  heading: string
  subtitle: string
  image: string
  stats: { value: string; label: string }[]
}) {
  return (
    <HeroShell image={image} stats={stats}>
      <p className="text-brand text-sm font-semibold mb-4">{badge}</p>
      <h1 className={heroHeading}>{heading}</h1>
      {partners && <ProgramPartnerLogos partners={partners} />}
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

const partnerLogos = {
  aafm: { src: "/images/aafm/aafm-logo.jpg", name: "AAFM India", width: 800, height: 300 },
  ibm: { src: "/images/aafm/ibm-logo.png", name: "IBM", width: 295, height: 138 },
  datagami: { src: "/images/logo/datagami-logo.webp", name: "Datagami", width: 256, height: 159 },
  "amar-ujala": { src: "/images/aafm/amar-ujala-logo.png", name: "Amar Ujala", width: 240, height: 35 },
}

export function ProgramPartnerLogos({ partners }: { partners: AafmProgram["partners"] }) {
  return (
    <ul aria-label="Program partners" className="flex flex-wrap items-center gap-2 mb-5">
      {partners.map((partner) => {
        const logo = partnerLogos[partner]
        return (
          <li key={partner} className="flex h-14 w-24 items-center justify-center rounded-lg bg-white border border-gray-200 p-2">
            <Image src={logo.src} alt={logo.name} width={logo.width} height={logo.height} className="max-h-10 w-full object-contain" />
          </li>
        )
      })}
    </ul>
  )
}
