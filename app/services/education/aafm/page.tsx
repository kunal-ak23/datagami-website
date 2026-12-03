import type { Metadata } from "next"
import Link from "next/link"
import Breadcrumbs from "@/components/layout/breadcrumbs"
import { AafmHero, Block, CheckList, InfoCards, aafmCard } from "@/components/sections/aafm-blocks"
import { CTASection } from "@/components/sections/cta-section"
import { FAQSection } from "@/components/sections/faq-section"
import { generateItemListSchema } from "@/lib/schemas/item-list"
import { aafm, aafmHiringNetwork, aafmPrograms } from "@/lib/data/aafm"

export const metadata: Metadata = {
  title: "AAFM Finance Degree Programs for Universities",
  description: aafm.metaDescription,
  alternates: { canonical: `https://www.datagami.in${aafm.href}` },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Datagami",
    title: "AAFM Finance Degree Programs | Datagami",
    description: aafm.metaDescription,
    url: aafm.href,
    images: [{ url: aafm.heroImage, width: 1920, height: 1080, alt: "AAFM finance degree programs" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AAFM Finance Degree Programs | Datagami",
    description: aafm.metaDescription,
    images: [aafm.heroImage],
  },
}

const companyCount = aafmHiringNetwork.reduce((n, g) => n + g.companies.length, 0)

const listSchema = generateItemListSchema("AAFM degree programs", aafmPrograms)

export default function AafmPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(listSchema) }} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Services", href: "/services" },
            { label: "AAFM Programs" },
          ]}
        />
      </div>

      <AafmHero
        badge="In partnership with AAFM India"
        heading="Finance degrees built for careers"
        subtitle={aafm.description}
        image={aafm.heroImage}
        stats={aafm.stats}
      />

      <Block title="About AAFM">
        <div className={`${aafmCard} max-w-4xl mx-auto flex flex-col sm:flex-row items-center gap-6`}>
          <div className="bg-white rounded-xl p-3 shrink-0">
            <img src={aafm.logo} alt="American Academy of Financial Management logo" className="h-14 w-auto" />
          </div>
          <p className="text-muted-brand">{aafm.about}</p>
        </div>
      </Block>

      <Block title="Four degree programs" shaded>
        <div className="grid md:grid-cols-2 gap-6">
          {aafmPrograms.map((p) => (
            <Link key={p.slug} href={p.href} className="glass-card dark:liquid-glass rounded-xl overflow-hidden hover:shadow-brand-md transition-all">
              <img src={p.cardImage} alt="" loading="lazy" className="w-full aspect-[16/9] object-cover object-[center_30%]" />
              <div className="p-6">
                <p className="text-sm font-semibold text-brand">{p.level} · {p.duration}</p>
                <h3 className="text-xl font-semibold text-dark mt-1 mb-2">{p.name}</h3>
                <p className="text-sm text-muted-brand mb-4">{p.summary}</p>
                <span className="text-sm font-medium text-brand">See the program &rarr;</span>
              </div>
            </Link>
          ))}
        </div>
      </Block>

      <Block title="ACFE® on your campus" description="ACFE® is the AAFM Centre for Financial Excellence: a training hub for banking and finance skills.">
        <img src={aafm.centreImage} alt="Example of a finance classroom and lab" loading="lazy" className="w-full max-h-[420px] object-cover rounded-2xl mb-8" />
        <InfoCards items={aafm.acfeReasons} columns="sm:grid-cols-2 lg:grid-cols-5" />
      </Block>

      <Block title="Certifications and support" shaded>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {aafm.certificationGroups.map((g) => (
            <div key={g.title} className={aafmCard}>
              <h3 className="text-lg font-semibold text-dark mb-4">{g.title}</h3>
              <CheckList items={g.items} />
            </div>
          ))}
        </div>
      </Block>

      <Block title="How a semester runs">
        <InfoCards items={aafm.phases.map((p, i) => ({ ...p, label: `Phase ${i + 1}` }))} />
      </Block>

      <Block title="Assessment and campus setup" shaded>
        <div className="grid md:grid-cols-2 gap-6">
          <div className={aafmCard}>
            <h3 className="text-lg font-semibold text-dark mb-4">How students are assessed</h3>
            <CheckList items={aafm.assessment} />
          </div>
          <div className={aafmCard}>
            <h3 className="text-lg font-semibold text-dark mb-4">What a campus needs</h3>
            <CheckList items={aafm.campusNeeds} />
          </div>
        </div>
      </Block>

      <Block title="Steps to launch">
        <InfoCards items={aafm.launchSteps.map((s, i) => ({ ...s, label: `Step ${i + 1}` }))} />
      </Block>

      <Block title="Hiring network" description={`${companyCount} companies in AAFM’s placement list.`} shaded>
        <div className="space-y-8">
          {aafmHiringNetwork.map((g) => (
            <div key={g.title}>
              <h3 className="text-lg font-semibold text-dark mb-3">{g.title} ({g.companies.length})</h3>
              <ul className="flex flex-wrap gap-2">
                {g.companies.map((c) => (
                  <li key={c} className="glass-card dark:liquid-glass rounded-full px-4 py-1.5 text-sm text-dark">{c}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="text-xs text-muted-brand mt-6">A listing does not guarantee a job or an open vacancy.</p>
      </Block>

      <FAQSection faqs={aafm.faqs} />

      <CTASection
        title="Bring AAFM programs to your campus"
        description="Talk to us about degrees, certifications and an ACFE® centre."
        buttonText="Partner with Us"
        buttonHref="/contact"
      />
    </>
  )
}
