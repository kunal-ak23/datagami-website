import type { Metadata } from "next"
import { graph, jsonLd, serviceJsonLd } from "@/lib/seo"
import Breadcrumbs from "@/components/layout/breadcrumbs"
import { HeroFull } from "@/components/sections/hero-full"
import { SectionHeader } from "@/components/sections/section-header"
import { StatsBar } from "@/components/sections/stats-bar"
import { CTASection } from "@/components/sections/cta-section"
import { studentPlacement } from "@/lib/data/services"
import { GraduationCap, Building2, Briefcase } from "lucide-react"

import { FadeIn } from "@/components/motion/fade-in"
import { StaggerChildren, StaggerItem } from "@/components/motion/stagger-children"

export const metadata: Metadata = {
  title: "Student Placement and Campus Recruitment Support",
  description:
    "Placement support for colleges: campus recruitment drives, resume building, skill assessment, employer matching and interview preparation for graduates.",
  alternates: {
    canonical: "https://www.datagami.in/services/hiring/student-placement",
  },
  openGraph: {
    title: "Student Placement and Campus Recruitment Support | Datagami",
    description:
      "Placement support for colleges: campus recruitment drives, resume building, skill assessment, employer matching and interview preparation for graduates.",
    images: ["/images/hero/hero-students-collaborating.png"],
  },
}

const stats = [
  { value: "10K+", label: "Students Placed" },
  { value: "30+", label: "University Partners" },
  { value: "85%", label: "First-Job Placement" },
]

const focusAreas = [
  {
    icon: <GraduationCap className="size-6" />,
    title: "University Partnerships",
    description:
      "Deep collaborations with 30+ universities and colleges to identify and prepare top graduating talent.",
  },
  {
    icon: <Building2 className="size-6" />,
    title: "Campus Recruitment",
    description:
      "Organize and manage campus recruitment drives connecting students directly with hiring companies.",
  },
  {
    icon: <Briefcase className="size-6" />,
    title: "Career Readiness",
    description:
      "Resume building, interview coaching, and soft-skill workshops to maximize placement success.",
  },
]

const serviceSchema = graph(
  serviceJsonLd({
    path: "/services/hiring/student-placement",
    name: "Student Placement",
    serviceType: "Student placement",
    description:
      "Placement support that connects programme graduates with employers in BFSI, IT, clinical research and emerging technology: profile building, skill assessment, employer matching and interview preparation.",
  }),
)

export default function StudentPlacementPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(serviceSchema) }} />
      {/* Breadcrumbs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Services", href: "/services" },
            { label: "Hiring", href: "/services#hiring" },
            { label: "Student Placement" },
          ]}
        />
      </div>

      {/* Hero */}
      <HeroFull
        heading="Student Placement & Campus Recruitment"
        subtitle="Placement services and campus recruitment support that connect programme graduates with employers in BFSI, IT, clinical research and emerging technology. Our placement cell maintains a 95% success rate across programs."
        backgroundImage="/images/site/student-placement-desktop.jpg"
      />

      {/* What We Do */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <SectionHeader
              title="What We Do"
              description="Bridging the gap between academic achievement and career success."
            />
          </FadeIn>
          <StaggerChildren className="grid md:grid-cols-3 gap-8">
            {focusAreas.map((area, index) => (
              <StaggerItem key={index}>
                <div
                  className="p-6 rounded-xl border border-border-custom hover:shadow-md transition-shadow"
                >
                  <div className="w-12 h-12 rounded-lg bg-brand/10 flex items-center justify-center mb-4 text-brand">
                    {area.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-dark mb-2">
                    {area.title}
                  </h3>
                  <p className="text-sm text-muted-brand">{area.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* Our Process */}
      <section className="py-16 bg-alt">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <SectionHeader
              title="Our Process"
              description="From profile building to successful placement."
            />
          </FadeIn>
          <StaggerChildren className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {studentPlacement.processSteps.map((s) => (
              <StaggerItem key={s.step}>
                <div
                  className="relative p-6 rounded-xl border border-border-custom hover:shadow-md transition-shadow"
                >
                  <div className="w-10 h-10 rounded-full bg-brand text-dark font-bold flex items-center justify-center mb-4 text-lg">
                    {s.step}
                  </div>
                  <h3 className="text-lg font-semibold text-dark mb-2">
                    {s.title}
                  </h3>
                  <p className="text-sm text-muted-brand">{s.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* Impact Stats */}
      <FadeIn>
        <StatsBar stats={stats} variant="dark" />
      </FadeIn>

      {/* CTA */}
      <FadeIn>
        <CTASection
          title="Connect Students with Careers"
          description="Partner with us to give your students the career launchpad they deserve."
          buttonText="Partner With Us"
          buttonHref="/contact"
          variant="primary"
        />
      </FadeIn>
    </>
  )
}
