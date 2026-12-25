import type { Metadata } from "next"
import Link from "next/link"
import {
  GraduationCap, Code, Award, BookOpen, Monitor, Users, Server,
  ArrowRight, CheckCircle, Layers, Target, Scale, Clock, BarChart3,
} from "lucide-react"

import { HeroShell } from "@/components/sections/hero-shell"
import { SectionHeader } from "@/components/sections/section-header"
import { FeatureGrid } from "@/components/sections/feature-grid"
import { CTASection } from "@/components/sections/cta-section"
import { FAQSection } from "@/components/sections/faq-section"
import { ProgramCard } from "@/components/cards/program-card"
import { LogoTicker } from "@/components/carousels/logo-ticker"
import { IndustriesGrid } from "@/components/sections/industries-grid"

import { company } from "@/lib/data/company"
import { allPartners } from "@/lib/data/partners"

export const metadata: Metadata = {
  title: "Education Technology & Enterprise Solutions | Datagami",
  description:
    "Industry-aligned degree programs, AI-powered learning technology, recruitment and enterprise software for universities and businesses across India.",
  alternates: {
    canonical: "https://www.datagami.in",
  },
  openGraph: {
    title: "Datagami - Education Technology & Enterprise Solutions",
    description:
      "Industry-aligned degree programs, AI-powered learning technology, recruitment and enterprise software for universities and businesses across India.",
    images: ["/images/hero/hero-students-collaborating.png"],
  },
}

const heroStats = [
  { target: company.stats.partnerUniversities, label: "Universities" },
  { target: company.stats.studentsImpacted, label: "Students Impacted" },
  { target: company.stats.programsDelivered, label: "Programs Delivered" },
]

const pillars = [
  {
    icon: <GraduationCap className="size-7" />,
    title: "Education Programs",
    description: "Degree-integrated programs and skill-based courses that embed into any university curriculum.",
    href: "#education",
  },
  {
    icon: <Monitor className="size-7" />,
    title: "Learning Platform",
    description: "EduDron, Datagami's platform for learning, exams, admissions, campus administration and career guidance.",
    href: "#platform",
  },
  {
    icon: <Users className="size-7" />,
    title: "Talent & Hiring",
    description: "Recruitment and staffing delivered as a service, from sourcing to onboarding.",
    href: "#talent",
  },
  {
    icon: <Server className="size-7" />,
    title: "Enterprise Software",
    description: "Custom software engineering, AI platforms and managed infrastructure for institutions.",
    href: "#software",
  },
]

const educationPrograms = [
  {
    title: "TechLEARN",
    href: "/services/education/techlearn",
    icon: <Code className="size-6" />,
    image: "/images/cards/techlearn-card.png",
    description:
      "Industry-ready specialisations in cloud, cyber security, AI, data science and financial engineering. Integrate them into any IT degree.",
  },
  {
    title: "AAFM Programs",
    href: "/services/education/aafm",
    icon: <GraduationCap className="size-6" />,
    image: "/images/aafm/card-aafm.jpg",
    description:
      "Four finance degree programs with AAFM India, plus a Centre for Financial Excellence on your campus.",
  },
  {
    title: "IBM ICE",
    href: "/services/education/ibm-ice",
    icon: <Award className="size-6" />,
    image: "/images/cards/ibm-ice-card.png",
    description:
      "IBM-certified, industry-aligned technology specialisations embedded into your degree through project-based learning and IBM digital badges.",
  },
  {
    title: "Skill-Based Short-Term Courses",
    href: "/services/education/short-term-courses",
    icon: <BookOpen className="size-6" />,
    image: "/images/short-term-courses/program-in-action.png",
    description:
      "UGC & NEP 2020-aligned, credit-linked skill courses for UG & PG students: career-ready credentials across 10+ in-demand domains.",
  },
  {
    title: "FinLEARN",
    href: "/services/education/finlearn",
    icon: <GraduationCap className="size-6" />,
    image: "/images/cards/finlearn-card.jpg",
    description:
      "Integrated BFSI & finance degree programs and short-term certifications, in association with AAFM, with a 95% placement rate.",
  },
]

const featureRows = [
  {
    id: "platform",
    eyebrow: "Learning Platform",
    title: "EduDron: learning, exams and campus administration on one platform",
    description:
      "EduDron, by Datagami, is a platform for Indian colleges and universities covering learning, exams, admissions, campus administration, governance and career guidance. Each institution gets its own branded space on the web, Android and iOS.",
    points: [
      "AI-assisted course drafts, reviewed by educators",
      "Exams with webcam invigilation",
      "Certificates with a public verification page",
      "RIASEC career-interest test",
      "Career Bridge 360 jobs portal",
      "Admissions, fees and governance modules",
    ],
    // Figures published on edudron.com, as on 7 December 2026.
    stats: [
      { v: "9", l: "institutions using EduDron (7 Dec 2026)" },
      { v: "4,465", l: "learners enrolled (7 Dec 2026)" },
      { v: "6,630", l: "certificates issued (7 Dec 2026)" },
    ],
    external: { href: "https://www.edudron.com", label: "Visit edudron.com" },
    href: "/services/products/edudron",
    cta: "Explore EduDron",
    image: "/images/site/edudron-lms-mobile.jpg",
    imageAlt: "EduDron learning platform on a phone and laptop",
  },
  {
    id: "talent",
    eyebrow: "Talent & Hiring",
    title: "Recruitment & Staffing: delivered as a service",
    description:
      "We connect organisations with high-caliber professionals across technology, life sciences, engineering, finance and more, handling everything from sourcing and screening to onboarding, so you hire faster and smarter.",
    points: [
      "Recruitment as a Service (RaaS)",
      "Permanent, contract & contract-to-hire",
      "Niche and high-volume hiring",
      "End-to-end: sourcing to onboarding",
    ],
    stats: [
      { v: "15+", l: "years leadership experience" },
      { v: "8", l: "industries served" },
      { v: "7", l: "staffing models" },
    ],
    href: "/services/hiring/talent-acquisition",
    cta: "Explore Recruitment & Staffing",
    image: "/images/site/talent-acquisition-mobile.jpg",
    imageAlt: "Recruitment and staffing professionals",
  },
  {
    id: "software",
    eyebrow: "Enterprise Software",
    title: "Custom enterprise software, AI platforms & managed infrastructure",
    description:
      "Custom software engineering, AI-enabled platforms, and NOC/SOC enterprise infrastructure for institutions that demand control. We architect systems. We don't deploy templates.",
    points: [
      "Custom enterprise software in production",
      "Enterprise infrastructure & managed services",
      "AI & advanced analytics, embedded",
      "Security-first, audit-ready architecture",
    ],
    stats: [
      { v: "5,000+", l: "active platform users" },
      { v: "5+", l: "years operational" },
      { v: "3", l: "countries served" },
    ],
    href: "/services/software/enterprise-solutions",
    cta: "Explore Enterprise Solutions",
    image: "/images/site/enterprise-solutions-mobile.jpg",
    imageAlt: "Enterprise software and infrastructure team",
  },
]

const whyChooseIcons = [
  <Layers key="layers" className="size-6" />,
  <Target key="target" className="size-6" />,
  <Scale key="scale" className="size-6" />,
  <Clock key="clock" className="size-6" />,
  <Users key="users" className="size-6" />,
  <BarChart3 key="barchart" className="size-6" />,
]

const homeFaqs = [
  {
    question: "What does Datagami offer?",
    answer:
      "Datagami is a B2B education-technology and enterprise solutions partner. We deliver degree-integrated education programs (FinLEARN, AAFM Programs, TechLEARN, IBM ICE) and skill-based short-term courses, the EduDron platform for colleges and universities (www.edudron.com), recruitment & staffing services, and custom enterprise software & digital solutions, for universities, institutions and businesses.",
  },
  {
    question: "How many universities does Datagami partner with?",
    answer:
      "Datagami partners with 30+ universities and institutions, impacting over 10,000 students through 200+ programs delivered across BFSI, technology, AI, data science, cyber security and more.",
  },
  {
    question: "Who is Datagami for?",
    answer:
      "Universities and colleges looking to embed industry-aligned programs and a modern learning platform; and businesses that need recruitment & staffing or custom enterprise software, AI platforms and managed infrastructure.",
  },
  {
    question: "How can my institution or business partner with Datagami?",
    answer:
      "Reach out through our contact page or email query@datagami.in. We offer a free initial consultation to understand your goals, followed by a tailored proposal and dedicated implementation support.",
  },
]

const homeButton =
  "inline-flex items-center gap-2 bg-brand text-[#20211F] px-4 xl:px-6 py-3 text-sm xl:text-base font-semibold hover:bg-brand-dark transition-colors"

export default function Home() {
  return (
    <>
      {/* 1. Hero */}
      <HeroShell
        image="/images/site/home-desktop.jpg"
        stats={heroStats.map((s) => ({ value: s.target, label: s.label }))}
      >
        <span className="block text-brand text-xs sm:text-sm font-semibold uppercase tracking-wider mb-3">
          Education · Platform · Talent · Software
        </span>
        <h1 className="text-3xl xl:text-[2.6rem] leading-tight text-dark mb-4">
          Bridging academia and industry with programs, platforms and people
        </h1>
        <p className="text-base xl:text-lg leading-relaxed text-body mb-7">
          Datagami helps universities and businesses close the gap between learning and the real world, through degree-integrated programs, an AI-powered learning platform, recruitment &amp; staffing, and custom enterprise software.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href="#pillars" className={homeButton}>
            Explore Solutions
            <ArrowRight className="size-5" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 border border-dark text-dark px-4 xl:px-6 py-3 text-sm xl:text-base font-semibold hover:bg-background transition-colors"
          >
            Partner with Us
          </Link>
        </div>
      </HeroShell>

      {/* 2. Trusted-by ticker */}
      <section className="py-12 border-b border-border-custom">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
          <p className="text-center text-sm font-semibold uppercase tracking-wider text-muted-brand">
            Trusted by leading universities &amp; institutions
          </p>
        </div>
        <LogoTicker logos={allPartners.map((p) => ({ name: p.name, src: p.logo }))} />
      </section>

      {/* 3. Four pillars */}
      <section id="pillars" className="py-16 md:py-20 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Four ways we partner with you"
            description="One company across the full arc, from designing programs to placing graduates and building the systems that run it all."
            
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((p) => (
              <div key={p.title}>
                <Link
                  href={p.href}
                  className="group flex flex-col h-full glass-card dark:liquid-glass rounded-2xl p-7 border border-transparent hover:border-brand/30 hover:shadow-brand-md transition-all"
                >
                  <div className="w-14 h-14 rounded-xl bg-brand/10 flex items-center justify-center mb-4 text-brand">
                    {p.icon}
                  </div>
                  <h3 className="text-lg font-bold text-dark mb-2">{p.title}</h3>
                  <p className="text-sm text-muted-brand mb-4">{p.description}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 text-brand font-medium text-sm group-hover:gap-2.5 transition-all">
                    Learn more <ArrowRight className="size-4" />
                  </span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Education programs */}
      <section id="education" className="py-16 md:py-20 bg-alt scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Education programs that embed into your degrees"
            description="Industry-aligned programs and skill-based courses universities plug into any curriculum, with certifications, hands-on projects and placement support."
            
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {educationPrograms.map((p) => (
              <div key={p.title}>
                <ProgramCard
                  title={p.title}
                  description={p.description}
                  href={p.href}
                  icon={p.icon}
                  backgroundImage={p.image}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Flagship feature rows: EduDron, Recruitment, Enterprise */}
      {featureRows.map((row, i) => {
        const imageFirst = i % 2 === 1
        return (
          <section key={row.id} id={row.id} className="py-16 md:py-20 scroll-mt-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                {/* Image */}
                <div className={imageFirst ? "lg:order-1" : "lg:order-2"}>
                  <img
                    src={row.image}
                    alt={row.imageAlt}
                    loading="lazy"
                    className="w-full object-cover object-bottom aspect-[16/10]"
                  />
                </div>

                {/* Text */}
                <div className={imageFirst ? "lg:order-2" : "lg:order-1"}>
                  <div>
                    <span className="block text-brand text-sm font-semibold uppercase tracking-wider mb-3">
                      {row.eyebrow}
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold text-dark mb-4">{row.title}</h2>
                    <p className="text-muted-brand leading-relaxed mb-6">{row.description}</p>

                    <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-3 mb-8">
                      {row.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2">
                          <CheckCircle className="size-5 text-brand shrink-0 mt-0.5" />
                          <span className="text-sm text-dark">{pt}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-6 mb-8">
                      {row.stats.map((s) => (
                        <div key={s.l}>
                          <p className="text-2xl font-bold text-brand">{s.v}</p>
                          <p className="text-xs text-muted-brand max-w-[10rem]">{s.l}</p>
                        </div>
                      ))}
                    </div>

                    <Link
                      href={row.href}
                      className="inline-flex items-center gap-2 bg-[#1A1A1A] text-white px-8 py-3 font-semibold hover:bg-[#1A1A1A]/90 transition-colors"
                    >
                      {row.cta}
                      <ArrowRight className="size-5" />
                    </Link>
                    {row.external && (
                      <a
                        href={row.external.href}
                        className="ml-0 sm:ml-4 mt-3 sm:mt-0 inline-flex items-center gap-2 border border-dark text-dark px-8 py-3 font-semibold hover:bg-background transition-colors"
                      >
                        {row.external.label}
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </section>
        )
      })}

      {/* 6. Mid CTA */}
      <CTASection
        title="Ready to transform your institution or business?"
        description="Tell us your goals. We'll tailor the programs, platform, talent or software to fit."
        buttonText="Partner with Datagami"
        buttonHref="/contact"
        variant="primary"
      />

      {/* 7. Why partner with Datagami */}
      <section className="py-16 md:py-20 bg-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader title="Why partner with Datagami" gradient />
          <FeatureGrid
            features={company.whyChooseUs.map((item, index) => ({
              icon: whyChooseIcons[index],
              title: item.title,
              description: item.description,
            }))}
          />
        </div>
      </section>

      {/* 8. Industries we serve */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Industries we serve"
            description="Powering future-ready skills and digital transformation across sectors."
            
          />
          <IndustriesGrid />
        </div>
      </section>

      {/* 9. FAQs */}
      <FAQSection faqs={homeFaqs} />

      {/* 11. Final CTA */}
      <CTASection
        title="Let's build the future together"
        buttonText="Start the Conversation"
        buttonHref="/contact"
        variant="dark"
      />
    </>
  )
}
