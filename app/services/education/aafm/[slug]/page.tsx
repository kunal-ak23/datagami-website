import { AafmPlacements } from "@/components/sections/aafm-placements"
import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import Breadcrumbs from "@/components/layout/breadcrumbs"
import { AafmHero, Block, CheckList, InfoCards, aafmCard } from "@/components/sections/aafm-blocks"
import { FAQSection } from "@/components/sections/faq-section"
import { CTASection } from "@/components/sections/cta-section"
import { aafm, aafmPrograms, getAafmProgram } from "@/lib/data/aafm"
import { generateCourseSchema } from "@/lib/schemas/course"

interface Props {
  params: Promise<{ slug: string }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return aafmPrograms.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const program = getAafmProgram((await params).slug)
  if (!program) return {}
  return {
    title: program.metaTitle,
    description: program.metaDescription,
    alternates: { canonical: `https://www.datagami.in${program.href}` },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: "Datagami",
      title: program.name,
      description: program.metaDescription,
      url: program.href,
      images: [{ url: program.heroImage, width: 1920, height: 1080, alt: program.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: program.name,
      description: program.metaDescription,
      images: [program.heroImage],
    },
  }
}

export default async function AafmProgramPage({ params }: Props) {
  const program = getAafmProgram((await params).slug)
  if (!program) notFound()

  const schema = generateCourseSchema({
    name: program.name,
    description: program.metaDescription,
    url: program.href,
    image: program.heroImage,
    credits: program.credits,
    level: program.level,
    credential: program.name,
  })
  const related = aafmPrograms.filter((p) => p.slug !== program.slug)
  const groupColumns = program.courseGroups.length === 3 ? "lg:grid-cols-3" : "md:grid-cols-2"

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Services", href: "/services" },
            { label: "AAFM Programs", href: aafm.href },
            { label: program.shortName },
          ]}
        />
      </div>

      <AafmHero
        badge={`${program.level} · ${program.duration}`}
        heading={program.name}
        subtitle={program.summary}
        image={program.heroImage}
        stats={program.stats}
        partners={program.partners}
      />

      <Block title="Program overview" description={program.overview}>
        <InfoCards
          items={program.delivery.map((d) => ({ title: d.name, detail: d.detail }))}
          columns="sm:grid-cols-2 lg:grid-cols-3"
        />
      </Block>

      <Block title="Semester journey" shaded>
        <InfoCards
          items={program.semesters.map((s) => ({ label: s.label, title: s.title, detail: "" }))}
          columns={program.semesters.length === 2 ? "md:grid-cols-2" : undefined}
        />
      </Block>

      <Block title="What students study">
        <div className={`grid gap-6 ${groupColumns}`}>
          {program.courseGroups.map((g) => (
            <div key={g.title} className={aafmCard}>
              <h3 className="text-lg font-semibold text-dark mb-4">{g.title}</h3>
              <CheckList items={g.courses} />
            </div>
          ))}
        </div>
      </Block>

      <Block title={program.practical.title} shaded>
        <InfoCards
          items={program.practical.items.map((title) => ({ title, detail: "" }))}
          columns="sm:grid-cols-2 lg:grid-cols-3"
        />
      </Block>

      {program.experience && (
        <Block title="Internship and major projects">
          <InfoCards
            items={program.experience}
            columns={program.experience.length === 3 ? "md:grid-cols-3" : undefined}
          />
        </Block>
      )}

      {program.certifications && (
        <Block title="Certifications" description={program.certificationNote} shaded>
          <InfoCards
            items={program.certifications.map((c) => ({ title: c.name, detail: c.detail }))}
            columns="sm:grid-cols-2 lg:grid-cols-3"
          />
        </Block>
      )}

      <Block title="Career paths" description="Roles this program prepares students to apply for.">
        <InfoCards items={program.careers.map((title) => ({ title, detail: "" }))} />
      </Block>

      {!program.slug.includes("journalism") && <AafmPlacements compact />}

      <FAQSection faqs={program.faqs} />

      <Block title="Other AAFM programs" shaded>
        <div className="grid md:grid-cols-3 gap-5">
          {related.map((p) => (
            <Link key={p.slug} href={p.href} className={`${aafmCard} hover:shadow-brand-md transition-all`}>
              <p className="text-sm font-semibold text-brand">{p.level} · {p.duration}</p>
              <h3 className="text-base font-semibold text-dark mt-1">{p.name}</h3>
            </Link>
          ))}
        </div>
      </Block>

      <CTASection
        title="Bring this program to your campus"
        description="Talk to us about offering this program at your institution."
        buttonText="Partner with Us"
        buttonHref="/contact"
      />
    </>
  )
}
