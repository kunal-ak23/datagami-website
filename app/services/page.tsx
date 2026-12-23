import type { Metadata } from "next"
import Link from "next/link"
import {
  GraduationCap,
  Monitor,
  Award,
  FlaskConical,
  Server,
  Users,
  Briefcase,
  MessageSquare,
} from "lucide-react"
import { HeroFull } from "@/components/sections/hero-full"
import Breadcrumbs from "@/components/layout/breadcrumbs"
import { SectionHeader } from "@/components/sections/section-header"
import { CTASection } from "@/components/sections/cta-section"
import { ProgramCard } from "@/components/cards/program-card"
import { ProductCard } from "@/components/cards/product-card"
import { ServiceCard } from "@/components/cards/service-card"
import { programs } from "@/lib/data/programs"
import { aafm } from "@/lib/data/aafm"
import { products } from "@/lib/data/products"
import { services } from "@/lib/data/services"

import { FadeIn } from "@/components/motion/fade-in"
import { StaggerChildren, StaggerItem } from "@/components/motion/stagger-children"

export const metadata: Metadata = {
  title: 'Education Technology, LMS & Staffing Solutions',
  description: "Explore Datagami's university programs, EduDron LMS, Total ERP, recruitment, staffing and custom enterprise software solutions.",
  alternates: {
    canonical: 'https://www.datagami.in/services',
  },
  openGraph: {
    title: 'Services - Education Programs, Enterprise Products & Consulting',
    description: "Explore Datagami's comprehensive solutions: FinLEARN BFSI programs, AAFM finance programs, TechLEARN tech training, IBM ICE certifications, EduDron LMS, Total ERP, and professional services.",
    images: ['/images/hero/hero-students-collaborating.png'],
  },
}

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <HeroFull
        heading="Our Solutions"
        subtitle="Explore our comprehensive range of education programs, enterprise products, and professional services"
        backgroundImage="/images/site/services-desktop.jpg"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Services" },
          ]}
        />

        {/* ── Summary ── */}
        <section className="pt-8">
          <p className="max-w-3xl text-body leading-relaxed">
            Datagami&apos;s services for universities and businesses fall into four groups: degree-integrated
            education programmes and short-term courses, the EduDron and Total ERP platforms, recruitment,
            placement and consulting, and custom enterprise software. Each card below links to the full page for
            that service, and the <Link href="/contact" className="text-brand font-medium hover:underline">contact page</Link>{" "}
            explains how to start a conversation with the team in Mumbai.
          </p>
        </section>


        <section className="py-16">
          <FadeIn>
            <SectionHeader
              title="Education Programs"
              description="Industry-aligned education programs designed to create job-ready professionals across finance, technology, healthcare, and digital payments."
              align="left"
            />
          </FadeIn>
          <StaggerChildren className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <StaggerItem>
              <ProgramCard
                title={programs.techlearn.name}
                description={programs.techlearn.tagline + ": Integrated specialisations in Cloud & Cyber Security, AI & Financial Engineering, and AI & Data Science, plus short-term courses."}
                href={programs.techlearn.href}
                icon={<Monitor className="size-6" />}
                backgroundImage="/images/cards/techlearn-card.png"
              />
            </StaggerItem>
            <StaggerItem>
              <ProgramCard
                title={aafm.name}
                description={aafm.tagline + ": " + aafm.description}
                href={aafm.href}
                icon={<GraduationCap className="size-6" />}
                backgroundImage={aafm.cardImage}
              />
            </StaggerItem>
            <StaggerItem>
              <ProgramCard
                title={programs.ibmIce.fullName}
                description={programs.ibmIce.tagline + ": Industry-recognized IBM badge certifications across technology, industry skills, and deep technical domains."}
                href={programs.ibmIce.href}
                icon={<Award className="size-6" />}
                backgroundImage="/images/cards/ibm-ice-card.png"
              />
            </StaggerItem>
            <StaggerItem>
              <ProgramCard
                title={programs.clinomic.name}
                description={programs.clinomic.tagline + ": " + programs.clinomic.duration + " program covering clinical research methodology, GCP, data management, and regulatory affairs."}
                href={programs.clinomic.href}
                duration={programs.clinomic.duration}
                icon={<FlaskConical className="size-6" />}
                backgroundImage="/images/cards/clinomic-card.png"
              />
            </StaggerItem>
            <StaggerItem>
              <ProgramCard
                title="Skill-Based Short-Term Courses"
                description="UGC & NEP 2020-aligned, credit-linked skill-based courses for UG & PG students: 10+ domains, 45-hour structured learning, and verifiable credentials."
                href="/services/education/short-term-courses"
                icon={<Award className="size-6" />}
              />
            </StaggerItem>
            <StaggerItem>
              <ProgramCard
                title={programs.finlearn.name}
                description={programs.finlearn.tagline + ": " + programs.finlearn.description}
                href={programs.finlearn.href}
                icon={<GraduationCap className="size-6" />}
                backgroundImage="/images/cards/finlearn-card.jpg"
              />
            </StaggerItem>
          </StaggerChildren>
        </section>

        {/* ── Enterprise Products ── */}
        <section className="py-16 border-t border-border-custom">
          <FadeIn>
            <SectionHeader
              title="Enterprise Products"
              description="Scalable software platforms built for educational institutions and mid-size enterprises."
              align="left"
            />
          </FadeIn>
          <StaggerChildren className="grid gap-8 sm:grid-cols-2">
            {products.map((product) => (
              <StaggerItem key={product.name}>
                <ProductCard
                  title={product.name}
                  description={product.description}
                  features={[...product.features]}
                  href={product.href}
                  backgroundImage={product.cardImage}
                />
              </StaggerItem>
            ))}
          </StaggerChildren>
        </section>

        {/* ── Professional Services ── */}
        <section className="py-16 border-t border-border-custom">
          <FadeIn>
            <SectionHeader
              title="Professional Services"
              description="Recruitment & staffing, placement support, and strategic consulting to power your workforce goals."
              align="left"
            />
          </FadeIn>
          <StaggerChildren className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <StaggerItem>
              <ServiceCard
                title={services[0].name}
                description={services[0].description}
                href={services[0].href}
                icon={<Users className="size-6" />}
              />
            </StaggerItem>
            <StaggerItem>
              <ServiceCard
                title={services[1].name}
                description={services[1].description}
                href={services[1].href}
                icon={<Briefcase className="size-6" />}
              />
            </StaggerItem>
            <StaggerItem>
              <ServiceCard
                title={services[2].name}
                description={services[2].description}
                href={services[2].href}
                icon={<MessageSquare className="size-6" />}
              />
            </StaggerItem>
          </StaggerChildren>
        </section>

        {/* ── Enterprise Solutions ── */}
        <section id="enterprise-solutions" className="py-16 border-t border-border-custom scroll-mt-24">
          <FadeIn>
            <SectionHeader
              title="Enterprise Solutions"
              description="Custom software engineering, AI-enabled platforms, and enterprise infrastructure for institutions that demand control."
              align="left"
            />
          </FadeIn>
          <StaggerChildren className="grid gap-6 sm:grid-cols-2">
            <StaggerItem>
              <ServiceCard
                title="Enterprise Software & Digital Solutions"
                description="Custom enterprise software, NOC/SOC infrastructure, multi-tenant SaaS, and architecture-level AI, engineered around your workflows, not templates."
                href="/services/software/enterprise-solutions"
                icon={<Server className="size-6" />}
              />
            </StaggerItem>
          </StaggerChildren>
        </section>
      </div>

      {/* CTA */}
      <FadeIn>
        <CTASection
          title="Find Your Perfect Solution"
          description="Connect with our team to find the right solution for your organization."
          buttonText="Discuss Your Needs"
          buttonHref="/contact"
          variant="dark"
        />
      </FadeIn>
    </>
  )
}
