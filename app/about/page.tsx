import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { EDUDRON_SUMMARY, EDUDRON_URL } from "@/lib/seo"
import { mumbaiOfficeFullAddress } from "@/lib/data/office"
import { MapPin, Target, Eye, Linkedin } from "lucide-react"
import { HeroFull } from "@/components/sections/hero-full"
import Breadcrumbs from "@/components/layout/breadcrumbs"
import { CTASection } from "@/components/sections/cta-section"
import { FAQSection } from "@/components/sections/faq-section"
import { company } from "@/lib/data/company"

import { FadeIn } from "@/components/motion/fade-in"
import { StaggerChildren, StaggerItem } from "@/components/motion/stagger-children"
import { LogoTicker } from "@/components/carousels/logo-ticker"
import { allPartners } from "@/lib/data/partners"

export const metadata: Metadata = {
  title: 'About Our Education Technology Company',
  description: 'Datagami Technology Services: pioneering B2B education technology company based in Mumbai. 30+ partner universities, 10K+ students impacted.',
  alternates: {
    canonical: 'https://www.datagami.in/about',
  },
  openGraph: {
    title: 'About Datagami - EdTech Company Transforming Higher Education Since 2019',
    description: 'Datagami Technology Services: pioneering B2B education technology company based in Mumbai. 30+ partner universities, 10K+ students impacted.',
    images: ['/images/hero/hero-about.png'],
  },
}

const milestones = [
  { year: "2019", title: "Company Established", description: "Founded in Mumbai with a 25-member team; partnered with IBM, SAS and EC-Council." },
  { year: "2020", title: "Pivot to B2B", description: "Moved to a B2B model, signed our first 4 universities and an SI contract with SBI Mutual Fund." },
  { year: "2021", title: "Universities & Contracts", description: "Two more universities, an SI contract with BDO, and a Dubai Oracle Retail migration." },
  { year: "2022", title: "FinLEARN Launched", description: "Launched FinLEARN, re-entered B2C, and onboarded 3 more universities." },
  { year: "2023", title: "EduDron LMS Launched", description: "Built EduDron LMS and technology courses; first FinLEARN and IBM ICE universities." },
  { year: "2024", title: "Clinomic Partnership", description: "Partnered with Clinomic and onboarded 7 universities for IBM ICE." },
  { year: "2025", title: "Building Our Courses", description: "Five more IBM ICE universities; began building our own courses." },
  { year: "2026", title: "Degree Specialisations", description: "Skill-based short-term courses, BCA/MCA degree-integrated specialisations, and MBA placement programs pan-India." },
]

function JourneyCard({ m }: { m: { year: string; title: string; description: string } }) {
  return (
    <div className="glass-card dark:liquid-glass rounded-xl p-4 text-center w-full hover:shadow-brand-md transition-all">
      <span className="text-lg font-bold text-brand">{m.year}</span>
      <h3 className="text-sm font-bold text-dark mt-0.5 mb-1 leading-snug">{m.title}</h3>
      <p className="text-[11px] leading-relaxed text-muted-brand">{m.description}</p>
    </div>
  )
}

const team = company.leadership.map((m) => ({
  name: m.name,
  title: m.title,
  subtitle: m.bio,
  image: m.image,
  linkedin: m.linkedin,
}))

const aboutFaqs = [
  {
    question: "When was Datagami founded?",
    answer: "Datagami Technology Services was established in 2019 in Mumbai with a vision to bridge the gap between academia and industry through technology-driven education solutions.",
  },
  {
    question: "Where are Datagami's offices located?",
    answer: `Datagami's office is in Mumbai (${mumbaiOfficeFullAddress}), serving universities and businesses across India.`,
  },
  {
    question: "Is EduDron a Datagami product?",
    answer: `Yes. ${EDUDRON_SUMMARY} Its product site is www.edudron.com.`,
  },
  {
    question: "What is Datagami's mission?",
    answer: "Our mission is to transform education by creating meaningful connections between learning and real-world application, leveraging cutting-edge technology solutions that bridge the skills gap effectively, and ensuring every student graduates with the skills and confidence to thrive.",
  },
]

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <HeroFull
        heading="Transforming Higher Education Through Innovation"
        subtitle="Datagami Technology Services Private Limited is a pioneering B2B education technology and consulting company dedicated to helping universities, institutions, and businesses navigate complex policy implementations, strengthen industry partnerships, and enhance student career readiness."
        backgroundImage="/images/site/about-desktop.jpg"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "About Us" },
          ]}
        />

        {/* ── What Datagami does ── */}
        <section className="pt-8 pb-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-dark mb-4">What does Datagami do?</h2>
            <p className="text-body leading-relaxed mb-4">
              Datagami Technology Services Private Limited is a Mumbai-based company that works with
              universities, institutions and businesses across India. It runs degree-integrated education
              programmes, builds the EduDron platform for colleges and universities, provides recruitment and
              staffing, and develops custom enterprise software. Every service is listed on the 
              <Link href="/services" className="text-brand font-medium underline-offset-2 hover:underline">services page</Link>.
            </p>
            <ul className="list-disc pl-5 space-y-2 text-body leading-relaxed">
              <li>
                <strong className="text-dark">Education programmes:</strong> 
                <Link href="/services/education/techlearn" className="text-brand font-medium underline-offset-2 hover:underline">TechLEARN</Link> technology specialisations, 
                <Link href="/services/education/ibm-ice" className="text-brand font-medium underline-offset-2 hover:underline">IBM ICE</Link>, 
                <Link href="/services/education/aafm" className="text-brand font-medium underline-offset-2 hover:underline">AAFM finance degrees</Link>, 
                <Link href="/services/education/finlearn" className="text-brand font-medium underline-offset-2 hover:underline">FinLEARN</Link>, 
                <Link href="/services/education/clinomic" className="text-brand font-medium underline-offset-2 hover:underline">Clinomic clinical research training</Link> and 
                <Link href="/services/education/short-term-courses" className="text-brand font-medium underline-offset-2 hover:underline">skill-based short-term courses</Link>.
              </li>
              <li>
                <strong className="text-dark">Platforms:</strong> {EDUDRON_SUMMARY} See 
                <a href={EDUDRON_URL} className="text-brand font-medium underline-offset-2 hover:underline">edudron.com</a> and the 
                <Link href="/services/products/edudron" className="text-brand font-medium underline-offset-2 hover:underline">EduDron overview</Link>. Datagami also offers 
                <Link href="/services/products/total-erp" className="text-brand font-medium underline-offset-2 hover:underline">Total ERP</Link> for higher education.
              </li>
              <li>
                <strong className="text-dark">Hiring and consulting:</strong> 
                <Link href="/services/hiring/talent-acquisition" className="text-brand font-medium underline-offset-2 hover:underline">recruitment and staffing</Link>, 
                <Link href="/services/hiring/student-placement" className="text-brand font-medium underline-offset-2 hover:underline">student placement</Link> and 
                <Link href="/services/hiring/consulting" className="text-brand font-medium underline-offset-2 hover:underline">strategic consulting</Link>.
              </li>
              <li>
                <strong className="text-dark">Enterprise software:</strong> 
                <Link href="/services/software/enterprise-solutions" className="text-brand font-medium underline-offset-2 hover:underline">custom software, AI-enabled platforms and managed infrastructure</Link>.
              </li>
            </ul>
          </div>
        </section>

        {/* ── Mission & Vision ── */}
        <section className="py-12">
          <StaggerChildren className="grid gap-8 md:grid-cols-2">
            {/* Mission */}
            <StaggerItem>
              <div className="rounded-2xl glass-card dark:liquid-glass p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex items-center justify-center size-11 rounded-full bg-brand/20">
                    <Target className="size-5 text-dark" />
                  </div>
                  <h2 className="text-lg font-bold text-dark">Our Mission</h2>
                </div>
                <p className="text-body leading-relaxed">{company.mission}</p>
              </div>
            </StaggerItem>

            {/* Vision */}
            <StaggerItem>
              <div className="rounded-2xl glass-card dark:liquid-glass p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex items-center justify-center size-11 rounded-full bg-brand/20">
                    <Eye className="size-5 text-dark" />
                  </div>
                  <h2 className="text-lg font-bold text-dark">Our Vision</h2>
                </div>
                <p className="text-body leading-relaxed">{company.vision}</p>
              </div>
            </StaggerItem>
          </StaggerChildren>
        </section>

        {/* ── Our Story ── */}
        <section className="py-12 border-t border-border-custom">
          <FadeIn>
            <h2 className="text-2xl font-bold text-dark mb-8 text-center">Our Story</h2>
          </FadeIn>
          <FadeIn>
            <div className="max-w-3xl mx-auto space-y-4">
              {company.story.split('\n\n').map((paragraph, i) => (
                <p key={i} className="text-body leading-relaxed">{paragraph}</p>
              ))}
            </div>
          </FadeIn>
        </section>

        {/* ── Core Values ── */}
        <section className="py-12 border-t border-border-custom">
          <FadeIn>
            <h2 className="text-2xl font-bold text-dark mb-10 text-center">Our Core Values</h2>
          </FadeIn>
          <StaggerChildren className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {company.coreValues.map((value) => (
              <StaggerItem key={value.title}>
                <div className="glass-card dark:liquid-glass rounded-xl p-5 hover:shadow-brand-md transition-all h-full">
                  <h3 className="text-base font-bold text-dark mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-brand">{value.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </section>

        {/* ── Company Timeline ── */}
        <section className="py-12 border-t border-border-custom">
          <FadeIn>
            <h2 className="text-2xl font-bold text-dark mb-10 text-center">Our Journey</h2>
          </FadeIn>
          {/* Desktop: horizontal timeline with alternating cards */}
          <FadeIn>
            <div className="hidden lg:block relative">
              <div className="absolute left-[6%] right-[6%] top-1/2 -translate-y-1/2 h-0.5 bg-gradient-to-r from-brand/20 via-brand/50 to-brand/20" />
              <div className="relative flex justify-between gap-4">
                {milestones.map((milestone, i) => (
                  <div key={milestone.year} className="flex-1 grid grid-rows-[1fr_auto_1fr] min-h-[300px]">
                    <div className="flex items-end justify-center pb-4">
                      {i % 2 === 0 && <JourneyCard m={milestone} />}
                    </div>
                    <div className="flex items-center justify-center">
                      <div className="size-3.5 rounded-full bg-brand ring-4 ring-brand/20" />
                    </div>
                    <div className="flex items-start justify-center pt-4">
                      {i % 2 === 1 && <JourneyCard m={milestone} />}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>

          {/* Mobile / tablet: compact stacked grid */}
          <StaggerChildren className="lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-4">
            {milestones.map((milestone) => (
              <StaggerItem key={milestone.year}>
                <JourneyCard m={milestone} />
              </StaggerItem>
            ))}
          </StaggerChildren>
        </section>

        {/* ── Team Section ── */}
        <section className="py-12 border-t border-border-custom">
          <FadeIn>
            <h2 className="text-2xl font-bold text-dark mb-10 text-center">Our Leadership Team</h2>
          </FadeIn>
          <StaggerChildren className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <StaggerItem key={member.name}>
                <div className="glass-card dark:liquid-glass rounded-2xl p-6 text-center h-full flex flex-col items-center hover:shadow-brand-md transition-all">
                  {member.image && <Image
                    src={member.image}
                    alt={member.name}
                    width={640}
                    height={640}
                    sizes="(max-width: 640px) 256px, (max-width: 1024px) 40vw, 256px"
                    loading="lazy"
                    className="mb-5 w-full max-w-64 aspect-square object-cover"
                  />}
                  <h3 className="text-base font-bold text-dark">{member.name}</h3>
                  {member.title && (
                    <p className="text-sm font-medium text-brand mt-1 mb-3 min-h-[2.5rem] flex items-center justify-center">
                      {member.title}
                    </p>
                  )}
                  {'subtitle' in member && member.subtitle && (
                    <p className="text-xs text-muted-brand leading-relaxed">{member.subtitle}</p>
                  )}
                  {member.linkedin && (
                    <a href={member.linkedin} target="_blank" rel="noopener noreferrer"
                      aria-label={`View ${member.name} on LinkedIn (opens in a new tab)`}
                      className="mt-5 inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-dark hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand">
                      <Linkedin className="size-4" aria-hidden="true" /> LinkedIn
                    </a>
                  )}
                </div>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </section>

        {/* ── Partners & Clients ── */}
        <section className="py-12 border-t border-border-custom">
          <FadeIn>
            <h2 className="text-2xl font-bold text-dark mb-10 text-center">Our Partners & Collaborations</h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <LogoTicker
              logos={allPartners.map((p) => ({ name: p.name, src: p.logo }))}
            />
          </FadeIn>
        </section>

        {/* ── Office Locations ── */}
        <section className="py-12 border-t border-border-custom">
          <FadeIn>
            <h2 className="text-2xl font-bold text-dark mb-10 text-center">Our Offices</h2>
          </FadeIn>
          <StaggerChildren className="grid gap-8 md:grid-cols-2">
            {company.offices.map((office) => (
              <StaggerItem key={office.city}>
                <div
                  className="rounded-2xl glass-card dark:liquid-glass p-6"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex items-center justify-center size-10 rounded-full bg-brand/20">
                      <MapPin className="size-5 text-dark" />
                    </div>
                    <h3 className="text-lg font-bold text-dark">{office.city}</h3>
                  </div>
                  <p className="text-body leading-relaxed">{office.address}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </section>
      </div>

      {/* FAQs */}
      <FadeIn>
        <FAQSection faqs={aboutFaqs} />
      </FadeIn>

      {/* CTA */}
      <FadeIn>
        <CTASection
          title="Partner With Us"
          description="Let's work together to create impactful education and technology solutions."
          buttonText="Get in Touch"
          buttonHref="/contact"
          variant="dark"
        />
      </FadeIn>
    </>
  )
}
