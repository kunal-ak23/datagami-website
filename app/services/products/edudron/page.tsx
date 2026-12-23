import type { Metadata } from "next"
import type { ReactNode } from "react"
import { EDUDRON_SOFTWARE_ID, EDUDRON_SUMMARY, EDUDRON_URL, graph, jsonLd, ORG_ID } from "@/lib/seo"
import Breadcrumbs from "@/components/layout/breadcrumbs"
import { HeroDark } from "@/components/sections/hero-dark"
import { SectionHeader } from "@/components/sections/section-header"
import { StatsBar } from "@/components/sections/stats-bar"
import { CTASection } from "@/components/sections/cta-section"
import { FAQSection } from "@/components/sections/faq-section"
import {
  Gamepad2, Wand2, Compass, Briefcase, BadgeCheck, Layers, Building2, GraduationCap, Users, Upload, ChevronRight, MonitorCheck, Camera, UserCheck, ListChecks, BarChart3, LineChart, FileSpreadsheet, ScrollText, Target, PenSquare, LifeBuoy, User, ShieldCheck, KeyRound, Database, Lock, Smartphone, WifiOff, FolderKanban, CalendarDays, Sparkles, CheckCircle,
} from "lucide-react"

import { FadeIn } from "@/components/motion/fade-in"
import { StaggerChildren, StaggerItem } from "@/components/motion/stagger-children"

export const metadata: Metadata = {
  title: "EduDron LMS and Campus Platform for Universities",
  description:
    "EduDron, by Datagami: courses, AI-assisted course drafts, invigilated online exams, verifiable certificates, career guidance and campus modules for universities.",
  alternates: {
    canonical: "https://www.datagami.in/services/products/edudron",
  },
  openGraph: {
    url: "https://www.datagami.in/services/products/edudron",
    title: "EduDron, by Datagami: a platform for Indian colleges and universities",
    description: EDUDRON_SUMMARY,
    images: ["/images/edudron-lms/dashboard.png"],
  },
}

// Production figures published on edudron.com, as on 7 December 2026. Update them together with that page.
const heroStats = [
  { value: "9", label: "Institutions using EduDron (7 Dec 2026)" },
  { value: "4,465", label: "Learners enrolled (7 Dec 2026)" },
  { value: "6,630", label: "Certificates issued (7 Dec 2026)" },
]

// --- What makes EduDron different (6 showcase rows) ---
// Every statement here must match edudron.com (product pages, security and privacy pages).
const differentiators = [
  {
    id: "ai-authoring",
    icon: <Wand2 className="size-6 text-brand" />,
    title: "AI-Assisted Course Authoring",
    lead: "Course drafts from a prompt, a PDF or both, finished by your educators.",
    body: "EduDron generates a course draft from a prompt, a PDF or both. The draft stays a draft until an educator edits and publishes it, so faculty remain responsible for what students see.",
    points: [
      ["Prompt or PDF", "Start a course from a topic prompt, an existing PDF, or both."],
      ["Educator review", "AI-generated course drafts stay drafts until an educator reviews and publishes them."],
      ["Shared question bank", "Faculty build exam questions together in one bank, at easy, medium and hard levels."],
    ],
    images: [
      { src: "/images/edudron-lms/ai-course-generation.png", alt: "EduDron AI course generation form turning a prompt into a structured course draft" },
    ],
  },
  {
    id: "career-mapping",
    icon: <Compass className="size-6 text-brand" />,
    title: "Career-Interest Test",
    lead: "Help students choose an academic and career path from their interests.",
    body: "The EduDron career-interest test is adaptive and based on the RIASEC model. Each student gets a guidance report with course recommendations. The test describes interests, not ability.",
    points: [
      ["RIASEC-based", "Adaptive questions across the six RIASEC interest areas."],
      ["Guidance report", "A report for each student, with course recommendations."],
      ["Interests, not ability", "The result describes what a student enjoys, not how able they are."],
    ],
    images: [
      { src: "/images/edudron-lms/psychometric-test.png", alt: "EduDron RIASEC career-interest test question screen" },
    ],
  },
  {
    id: "jobs-portal",
    icon: <Briefcase className="size-6 text-brand" />,
    title: "Career Bridge 360 Jobs Portal",
    lead: "Verified employers, openings and tracked applications.",
    body: "Career Bridge 360 connects students and graduates with employer organisations that EduDron verifies before they recruit. Students apply to openings, applications are tracked from submission onwards, and institutions can also use it to hire their own staff.",
    points: [
      ["Verified employers", "Employer organisations are verified before they recruit."],
      ["Tracked applications", "Applications are tracked from submission onwards."],
      ["Placement records", "Placements and featured postings are recorded in Career Bridge 360."],
    ],
    images: [
      { src: "/images/edudron-lms/integrated-job-portal.png", alt: "Career Bridge 360 listing job openings for students" },
      { src: "/images/edudron-lms/integrated-job-portal-2.png", alt: "Career Bridge 360 view of applications for an opening" },
    ],
  },
  {
    id: "credentials",
    icon: <BadgeCheck className="size-6 text-brand" />,
    title: "Verifiable Certificates",
    lead: "Certificates that anyone can check without logging in.",
    body: "EduDron issues a certificate automatically when a student completes a course. Each certificate has a public verification page that anyone can open by link or QR code, without logging in, and students can share their certificates on LinkedIn.",
    points: [
      ["Your branding", "Certificate templates in your institution's branding."],
      ["QR code and public page", "Scan the code or open the link to check a certificate from any device."],
      ["Revocation shown", "A revoked certificate shows as revoked on its verification page."],
    ],
    images: [
      { src: "/images/edudron-lms/verified-credentials.png", alt: "EduDron certificate template editor" },
      { src: "/images/edudron-lms/verified-credentials-2.png", alt: "EduDron public certificate verification page with a QR code" },
    ],
  },
  {
    id: "multi-tenancy",
    icon: <Layers className="size-6 text-brand" />,
    title: "Your Institution's Branding",
    lead: "Each institution sees its own colours, logo and fonts.",
    body: "Each institution on EduDron gets its own branded space, with its colours, logo, favicon and fonts, and the EduDron app shows students their institute's courses in its branding. Records are separated by tenant, and requests are checked against the signed-in user's institution.",
    points: [
      ["Brand settings", "Colours, logo, favicon and fonts for each institution."],
      ["Separated records", "Records are separated by tenant in the application."],
      ["Branded app", "The Android and iOS app shows each institute's courses in its own branding."],
    ],
    images: [
      { src: "/images/edudron-lms/white-label-tenant-1.png", alt: "EduDron tenant branded as Medicaps University" },
      { src: "/images/edudron-lms/white-label-tenant-2.png", alt: "EduDron tenant with a different institution's branding" },
    ],
  },
  {
    id: "simulations",
    icon: <Gamepad2 className="size-6 text-brand" />,
    title: "Business Simulations",
    lead: "Scenario practice in the same platform as courses and exams.",
    body: "EduDron's AI features include simulations, in which students submit decisions as a scenario unfolds. Like EduDron's other AI features, simulations produce drafts that educators review. Ask the Datagami team which simulation scenarios suit your programmes.",
    points: [
      ["Decisions in scenarios", "Students submit decisions as the simulation moves forward."],
      ["Educator review", "AI-produced simulation content starts as a draft for educators to review."],
    ],
    images: [
      { src: "/images/edudron-lms/job-simulation.png", alt: "EduDron business simulation screen with decision points" },
    ],
  },
]

// --- Capabilities index (anchor links to each section) ---
const capabilities = [
  { icon: <Wand2 className="size-5 text-brand" />, label: "AI Course Authoring", href: "#ai-authoring" },
  { icon: <Compass className="size-5 text-brand" />, label: "Career-Interest Test", href: "#career-mapping" },
  { icon: <Briefcase className="size-5 text-brand" />, label: "Jobs Portal", href: "#jobs-portal" },
  { icon: <BadgeCheck className="size-5 text-brand" />, label: "Verifiable Certificates", href: "#credentials" },
  { icon: <Layers className="size-5 text-brand" />, label: "Institution Branding", href: "#multi-tenancy" },
  { icon: <Gamepad2 className="size-5 text-brand" />, label: "Business Simulations", href: "#simulations" },
  { icon: <Building2 className="size-5 text-brand" />, label: "Academic Structure", href: "#structure" },
  { icon: <MonitorCheck className="size-5 text-brand" />, label: "Online Exams", href: "#exams" },
  { icon: <BarChart3 className="size-5 text-brand" />, label: "Reports & Dashboards", href: "#analytics" },
  { icon: <Users className="size-5 text-brand" />, label: "User Roles", href: "#roles" },
  { icon: <Smartphone className="size-5 text-brand" />, label: "Mobile App", href: "#mobile" },
  { icon: <ShieldCheck className="size-5 text-brand" />, label: "Security & Data", href: "#scale-security" },
  { icon: <Sparkles className="size-5 text-brand" />, label: "Campus Modules", href: "#premium" },
]

const branchingLevels = [
  { icon: <Building2 className="size-6 text-brand" />, label: "Institutes", description: "Colleges, departments and programmes" },
  { icon: <GraduationCap className="size-6 text-brand" />, label: "Classes", description: "Degree cohorts and streams" },
  { icon: <Users className="size-6 text-brand" />, label: "Sections", description: "Teaching groups" },
  { icon: <ListChecks className="size-6 text-brand" />, label: "Batches", description: "Cohorts by intake" },
]

const branchingPoints = [
  { icon: <Upload className="size-5 text-brand" />, title: "Bulk import", description: "Import and enrol learners in bulk from CSV or Excel files." },
  { icon: <MonitorCheck className="size-5 text-brand" />, title: "Exams by class and section", description: "Schedule each exam for the classes and sections that should sit it." },
  { icon: <CalendarDays className="size-5 text-brand" />, title: "Calendar feeds", description: "Calendar feeds, plus in-app and email notifications with quiet hours." },
]

const proctoringPoints = [
  ["Webcam invigilation", "Periodic webcam photos and an identity photo at the start. EduDron does not record video, capture the screen or use facial recognition."],
  ["Integrity controls", "Tab-switch logging with optional automatic submission, fullscreen warnings, and copy and paste blocking."],
  ["Question types", "Multiple choice, true/false, short answer, essay and matching, at easy, medium and hard levels."],
]

const evaluationPoints = [
  { icon: <UserCheck className="size-6 text-brand" />, title: "Faculty marking", description: "Objective questions are graded automatically; faculty mark the rest, with regrading and manual marks available." },
  { icon: <ShieldCheck className="size-6 text-brand" />, title: "Faculty decide integrity", description: "Faculty review the invigilation report, images and flags, and decide each integrity case themselves." },
  { icon: <CheckCircle className="size-6 text-brand" />, title: "Answer review", description: "After an exam closes, students can review their answers, and results insights show how the exam went." },
]

const analytics = [
  { icon: <BarChart3 className="size-7 text-brand" />, title: "Completion and results", description: "Course completion and exam results insights for faculty and administrators." },
  { icon: <LineChart className="size-7 text-brand" />, title: "Leadership dashboards", description: "KPI dashboards across admissions, fees, academics, placements and staff, with targets, threshold alerts and PDF reports." },
  { icon: <FileSpreadsheet className="size-7 text-brand" />, title: "Exports", description: "Exports to Excel and PDF." },
  { icon: <ScrollText className="size-7 text-brand" />, title: "Audit log", description: "An audit log that administrators can view." },
  { icon: <Target className="size-7 text-brand" />, title: "Placement records", description: "Placements and featured postings recorded in Career Bridge 360." },
]

const roles = [
  { icon: <Building2 className="size-6 text-brand" />, name: "Administrator", who: "Institution team", description: "Runs the institution's EduDron space: people, classes and sections, courses, exams, certificates and modules." },
  { icon: <PenSquare className="size-6 text-brand" />, name: "Content Manager", who: "Curriculum lead", description: "Builds and publishes courses, using AI-assisted drafts that stay drafts until an educator reviews them." },
  { icon: <GraduationCap className="size-6 text-brand" />, name: "Instructor", who: "Faculty", description: "Teaches, marks exams, and reviews invigilation reports and integrity cases." },
  { icon: <LifeBuoy className="size-6 text-brand" />, name: "Support", who: "Academic operations", description: "Helps learners and staff use the platform." },
  { icon: <User className="size-6 text-brand" />, name: "Learner", who: "Student", description: "Takes courses and exams, earns certificates and applies for openings, on the web and the mobile app." },
  { icon: <Briefcase className="size-6 text-brand" />, name: "Employer", who: "Career Bridge 360", description: "Posts openings and tracks applications once the organisation has been verified." },
]

const mobilePoints = [
  { icon: <Smartphone className="size-6 text-brand" />, title: "Android and iOS app", description: "Courses, chapter quizzes, exams, calendar and certificates in the institution's branding, with notes and highlights. Invigilated exams are taken in the web portal." },
  { icon: <WifiOff className="size-6 text-brand" />, title: "Cached course data", description: "The app shows cached course data when the connection drops." },
  { icon: <Briefcase className="size-6 text-brand" />, title: "Career Bridge 360 app", description: "A separate Career Bridge 360 app for openings and applications." },
]

const scaleStats = [
  { value: "TLS 1.2+", label: "Encryption in transit" },
  { value: "AES-256", label: "Encryption at rest" },
  { value: "India", label: "Data stored in Azure Central and South India" },
]

// As described on edudron.com/security and edudron.com/privacy.
const security = [
  { icon: <ShieldCheck className="size-7 text-brand" />, title: "Tenant separation", description: "Records are separated by tenant, and requests are checked against the signed-in user's institution." },
  { icon: <KeyRound className="size-7 text-brand" />, title: "Role-based access", description: "Administrators, content managers, instructors, support staff and learners each sign in with their own role." },
  { icon: <ScrollText className="size-7 text-brand" />, title: "Audit log", description: "Administrators can view an audit log of activity in their institution." },
  { icon: <Lock className="size-7 text-brand" />, title: "Encryption", description: "TLS 1.2 or higher in transit; AES-256 at rest for the primary database, uploaded files and backups." },
  { icon: <Database className="size-7 text-brand" />, title: "Hosted in India", description: "EduDron stores data primarily in Microsoft Azure's Central India and South India regions." },
]

// EduDron's campus modules, as described on edudron.com/product/campus. Status words match that page.
const premiumModules = [
  { icon: <GraduationCap className="size-6 text-brand" />, name: "Academics", delivers: "Campuses, sessions, subjects, syllabi, credit rules, exam schemes and each student's academic record.", who: "Live" },
  { icon: <Users className="size-6 text-brand" />, name: "Admissions CRM", delivers: "Enquiries from forms, campaigns, walk-ins and calls, counsellor pools, follow-ups and funnel reports.", who: "Live" },
  { icon: <FileSpreadsheet className="size-6 text-brand" />, name: "Fees and finance", delivers: "Fee structures and invoices for admitted students. Online fee payment is rolling out.", who: "Live; online payment rolling out" },
  { icon: <FolderKanban className="size-6 text-brand" />, name: "Governance", delivers: "Affiliation, inspections, statutory committees, grievance redressal, file tracking and documents.", who: "Live" },
  { icon: <LineChart className="size-6 text-brand" />, name: "Leadership dashboards", delivers: "KPI dashboards with targets, threshold alerts and scheduled reports.", who: "Live" },
  { icon: <Sparkles className="size-6 text-brand" />, name: "Education SLM", delivers: "A domain-specific Small Language Model for education. It is not part of the live platform.", who: "In development" },
]

const edudronFaqs = [
  {
    question: "What is EduDron?",
    answer: "EduDron, by Datagami, is a platform for Indian colleges and universities covering learning, exams, admissions, campus administration, governance and career guidance. It runs on the web, Android and iOS, and each institution gets its own branded space. Module-by-module detail is published on edudron.com.",
  },
  {
    question: "How is EduDron related to Datagami?",
    answer: "EduDron is built by Datagami Technology Services Private Limited, the Mumbai company behind this site. Datagami also works with universities on degree-integrated programmes, placements and enterprise software; EduDron is the platform institutions use for courses, exams, certificates, career guidance and campus administration.",
  },
  {
    question: "Has EduDron replaced Sineapp LMS?",
    answer: "Yes. EduDron is Datagami's current LMS offering and replaces the former Sineapp platform. Existing Sineapp enquiries and legacy links now lead to EduDron.",
  },
  {
    question: "How does EduDron invigilate online exams?",
    answer: "When an exam uses webcam invigilation, EduDron takes an identity photo at the start and periodic webcam photos, and logs events such as tab switches. It does not record video, capture the screen or use facial recognition. Faculty review the report and decide each integrity case themselves.",
  },
  {
    question: "Does EduDron use AI to mark exams or write courses?",
    answer: "EduDron uses AI to draft courses from a prompt, a PDF or both, and those drafts stay drafts until an educator reviews and publishes them. Objective questions are graded automatically and faculty mark the rest. A domain-specific Small Language Model for education is in development and is not part of the live platform.",
  },
  {
    question: "Can anyone verify an EduDron certificate?",
    answer: "Yes. EduDron issues a certificate automatically when a student completes a course, and each certificate has a public verification page. Anyone can open that page by link or QR code without logging in, and a revoked certificate shows as revoked.",
  },
  {
    question: "How is EduDron priced?",
    answer: "EduDron is priced per institution. Modules are switched on per institution and the terms are set in a proposal; there is no public price list. To discuss a proposal, email query@datagami.in or use the Datagami contact page.",
  },
  {
    question: "Does EduDron connect to our other systems?",
    answer: "EduDron imports learners from CSV or Excel files and exports reports to Excel and PDF. It has no ready-made LTI, SCORM, SIS or LMS connectors today, so talk to the team about your institution's existing systems before you plan a migration.",
  },
]

// The EduDron SoftwareApplication node is defined on edudron.com; this page refers to the same @id.
// No Offer: EduDron has no public price list.
const softwareSchema = graph({
  "@type": "SoftwareApplication",
  "@id": EDUDRON_SOFTWARE_ID,
  name: "EduDron",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Web, Android, iOS",
  url: EDUDRON_URL,
  publisher: { "@id": ORG_ID },
  description:
    "Courses and lessons, AI-assisted course authoring with educator review, a shared question bank, scheduled exams with webcam invigilation, verifiable certificates, a career-interest test, Career Bridge 360 and campus administration modules for institutions.",
})

function Screenshot({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="rounded-xl overflow-hidden glass-card dark:liquid-glass shadow-brand-md">
      <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-border-custom">
        <span className="size-2.5 rounded-full bg-red-400/70" />
        <span className="size-2.5 rounded-full bg-yellow-400/70" />
        <span className="size-2.5 rounded-full bg-green-400/70" />
      </div>
      <img src={src} alt={alt} loading="lazy" className="w-full" />
    </div>
  )
}

function PointRow({ icon, title, description }: { icon: ReactNode; title: string; description: string }) {
  return (
    <div className="flex items-start gap-3">
      <div className="w-10 h-10 rounded-lg bg-brand/10 flex items-center justify-center shrink-0">
        {icon}
      </div>
      <div>
        <h3 className="text-base font-semibold text-dark">{title}</h3>
        <p className="text-sm text-muted-brand">{description}</p>
      </div>
    </div>
  )
}

export default function EduDronLmsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(softwareSchema) }}
      />

      {/* Breadcrumbs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Services", href: "/services" },
            { label: "Products", href: "/services#products" },
            { label: "EduDron" },
          ]}
        />
      </div>

      {/* Hero */}
      <HeroDark
        heading="EduDron"
        subtitle={EDUDRON_SUMMARY}
        accentColor="text-brand"
        badgeText="AI-Powered LMS"
        stats={heroStats}
        ctaText="Visit edudron.com"
        ctaHref={EDUDRON_URL}
        backgroundImage="/images/site/edudron-lms-desktop.jpg"
        align="center"
        logoSrc="/images/edudron-lms/logo.png"
        logoAlt="EduDron logo"
      />

      {/* Executive summary */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <SectionHeader
              title="What EduDron covers"
              description="EduDron brings courses and lessons, AI-assisted course drafts that educators review, a shared question bank, scheduled exams with webcam invigilation, verifiable certificates, a career-interest test, the Career Bridge 360 jobs portal and campus administration modules into one branded space for each institution."
            />
          </FadeIn>
          <p className="max-w-3xl mx-auto -mt-4 mb-10 text-center text-muted-brand">
            Datagami builds EduDron and introduces it to the universities it works with. The full product
            description, module by module with its live or planned status, is on{" "}
            <a href={EDUDRON_URL} className="text-brand underline-offset-2 hover:underline font-medium">
              edudron.com
            </a>
            . Datagami also runs degree-integrated programmes such as{" "}
            <a href="/services/education/techlearn" className="text-brand underline-offset-2 hover:underline font-medium">TechLEARN</a>{" "}
            or{" "}
            <a href="/services/education/ibm-ice" className="text-brand underline-offset-2 hover:underline font-medium">IBM ICE</a>{" "}
            with universities.
          </p>
          <FadeIn delay={0.15}>
            <div className="max-w-3xl mx-auto">
              <Screenshot
                src="/images/edudron-lms/dashboard.png"
                alt="EduDron administrator dashboard showing courses, batches, classes, students and quick actions"
              />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Capabilities at a glance (clickable index) */}
      <section className="py-16 bg-alt">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <SectionHeader
              title="Everything EduDron does"
              description="An AI-powered LMS, end to end. Tap any capability to jump straight to the details."
            />
          </FadeIn>
          <StaggerChildren className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {capabilities.map((c) => (
              <StaggerItem key={c.href}>
                <a
                  href={c.href}
                  className="group flex items-center gap-3 glass-card dark:liquid-glass rounded-xl p-4 hover:shadow-brand-md transition-all duration-300 cursor-pointer h-full"
                >
                  <div className="w-10 h-10 rounded-lg bg-brand/10 flex items-center justify-center shrink-0">
                    {c.icon}
                  </div>
                  <span className="text-sm font-semibold text-dark group-hover:text-brand transition-colors">
                    {c.label}
                  </span>
                </a>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* What makes EduDron different */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <SectionHeader
              title="What makes EduDron different"
              description="Six things institutions ask about most. The status of every EduDron module is published on edudron.com."
            />
          </FadeIn>
          <div className="space-y-20">
            {differentiators.map((d, i) => (
              <FadeIn key={d.title}>
                <div id={d.id} className="grid lg:grid-cols-2 gap-10 items-center scroll-mt-24">
                  {/* Text */}
                  <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded-xl bg-brand/10 flex items-center justify-center shrink-0">
                        {d.icon}
                      </div>
                      <h3 className="text-2xl font-bold text-dark">{d.title}</h3>
                    </div>
                    <p className="text-base font-medium text-brand mb-2">{d.lead}</p>
                    <p className="text-muted-brand mb-6">{d.body}</p>
                    <div className="space-y-4">
                      {d.points.map(([t, desc]) => (
                        <div key={t} className="flex items-start gap-3">
                          <CheckCircle className="size-5 text-brand shrink-0 mt-0.5" />
                          <div>
                            <span className="font-semibold text-dark">{t}</span>
                            <span className="text-muted-brand">: {desc}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  {/* Images */}
                  <div className={`space-y-5 ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                    {d.images.map((img) => (
                      <Screenshot key={img.src} src={img.src} alt={img.alt} />
                    ))}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Mid-page demo CTA */}
      <FadeIn>
        <CTASection
          title="See it on your own content"
          description="We'll walk your team through EduDron using the workflows your institution runs every day."
          buttonText="Request a Demo"
          buttonHref="/contact"
          variant="primary"
        />
      </FadeIn>

      {/* Academic branching */}
      <section id="structure" className="py-16 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <SectionHeader
              title="Built for how institutions are organised"
              description="Model your real academic structure, branching from institutes down to individual batches."
            />
          </FadeIn>
          <FadeIn>
            <div className="flex flex-col md:flex-row items-stretch justify-center gap-3 md:gap-2 mb-12">
              {branchingLevels.map((level, i) => (
                <div key={level.label} className="flex flex-col md:flex-row items-center gap-3 md:gap-2">
                  <div className="glass-card dark:liquid-glass rounded-xl p-6 text-center w-full md:w-48">
                    <div className="w-12 h-12 rounded-xl bg-brand/10 flex items-center justify-center mx-auto mb-3">
                      {level.icon}
                    </div>
                    <h3 className="text-lg font-bold text-dark">{level.label}</h3>
                    <p className="text-xs text-muted-brand mt-1">{level.description}</p>
                  </div>
                  {i < branchingLevels.length - 1 && (
                    <ChevronRight className="size-6 text-brand rotate-90 md:rotate-0 shrink-0" />
                  )}
                </div>
              ))}
            </div>
          </FadeIn>
          <StaggerChildren className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {branchingPoints.map((p) => (
              <StaggerItem key={p.title}>
                <div className="glass-card dark:liquid-glass rounded-xl p-6 h-full">
                  <PointRow icon={p.icon} title={p.title} description={p.description} />
                </div>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* Exams & Evaluation */}
      <section id="exams" className="py-16 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <SectionHeader
              title="Online exams with webcam invigilation"
              description="EduDron schedules exams for each class and section from a shared question bank, with webcam invigilation and integrity cases that faculty decide."
            />
          </FadeIn>
          <div className="grid lg:grid-cols-2 gap-10 items-center mb-12">
            <FadeIn>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-12 h-12 rounded-xl bg-brand/10 flex items-center justify-center shrink-0">
                  <MonitorCheck className="size-6 text-brand" />
                </div>
                <h3 className="text-2xl font-bold text-dark">Exams and invigilation</h3>
              </div>
              <div className="space-y-4">
                {proctoringPoints.map(([t, desc]) => (
                  <div key={t} className="flex items-start gap-3">
                    <Camera className="size-5 text-brand shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-dark">{t}</span>
                      <span className="text-muted-brand">: {desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </FadeIn>
            <FadeIn delay={0.15}>
              <Screenshot
                src="/images/edudron-lms/exam-proctoring.png"
                alt="EduDron exam invigilation report with webcam photos and logged events for faculty review"
              />
            </FadeIn>
          </div>
          <StaggerChildren className="grid md:grid-cols-3 gap-6">
            {evaluationPoints.map((p) => (
              <StaggerItem key={p.title}>
                <div className="glass-card dark:liquid-glass rounded-xl p-6 h-full">
                  <div className="w-14 h-14 rounded-xl bg-brand/10 flex items-center justify-center mb-4">
                    {p.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-dark mb-2">{p.title}</h3>
                  <p className="text-sm text-muted-brand">{p.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* Reports & Analytics */}
      <section id="analytics" className="py-16 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <SectionHeader
              title="Reports and dashboards"
              description="EduDron gives faculty completion and results insights, gives leaders KPI dashboards, exports to Excel and PDF, and keeps an audit log that administrators can view."
            />
          </FadeIn>
          <StaggerChildren className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {analytics.map((a) => (
              <StaggerItem key={a.title}>
                <div className="glass-card dark:liquid-glass rounded-xl p-6 hover:shadow-brand-md transition-all h-full">
                  <div className="w-14 h-14 rounded-xl bg-brand/10 flex items-center justify-center mb-4">
                    {a.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-dark mb-2">{a.title}</h3>
                  <p className="text-sm text-muted-brand">{a.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* Who uses EduDron */}
      <section id="roles" className="py-16 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <SectionHeader
              title="Who uses EduDron"
              description="Each person signs in with a role that fits their work: administrators, content managers, instructors, support staff and learners, with employers on Career Bridge 360."
            />
          </FadeIn>
          <StaggerChildren className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {roles.map((role) => (
              <StaggerItem key={role.name}>
                <div className="glass-card dark:liquid-glass rounded-xl p-6 hover:shadow-brand-md transition-all h-full">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 rounded-xl bg-brand/10 flex items-center justify-center shrink-0">
                      {role.icon}
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-dark">{role.name}</h3>
                      <p className="text-xs text-brand font-medium">{role.who}</p>
                    </div>
                  </div>
                  <p className="text-sm text-muted-brand">{role.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* Mobile & offline */}
      <section id="mobile" className="py-16 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <FadeIn>
              <Screenshot
                src="/images/edudron-lms/mobile-app.png"
                alt="EduDron mobile app home screen in an institution's branding"
              />
            </FadeIn>
            <FadeIn delay={0.15}>
              <div className="lg:pl-4">
                <SectionHeader
                  title="EduDron on Android and iOS"
                  description="The EduDron app puts your institute's courses, chapter quizzes, exams, calendar and certificates on students' phones."
                  align="left"
                />
                <div className="space-y-5">
                  {mobilePoints.map((p) => (
                    <PointRow key={p.title} icon={p.icon} title={p.title} description={p.description} />
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Platform at scale & security */}
      <section id="scale-security" className="pt-16 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <SectionHeader
              title="Security and data"
              description="How EduDron protects institutional data, as described on the EduDron security and privacy pages."
            />
          </FadeIn>
        </div>
      </section>
      <FadeIn>
        <StatsBar stats={scaleStats} variant="dark" />
      </FadeIn>
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <StaggerChildren className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {security.map((s) => (
              <StaggerItem key={s.title}>
                <div className="glass-card dark:liquid-glass rounded-xl p-6 hover:shadow-brand-md transition-all h-full">
                  <div className="w-14 h-14 rounded-xl bg-brand/10 flex items-center justify-center mb-4">
                    {s.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-dark mb-2">{s.title}</h3>
                  <p className="text-sm text-muted-brand">{s.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* Premium modules */}
      <section id="premium" className="py-16 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <SectionHeader
              title="Campus modules, switched on per institution"
              description="EduDron modules are switched on per institution, and the terms are set in each institution's proposal. Status words match edudron.com."
            />
          </FadeIn>
          <StaggerChildren className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {premiumModules.map((m) => (
              <StaggerItem key={m.name}>
                <div className="glass-card dark:liquid-glass rounded-xl p-6 hover:shadow-brand-md transition-all h-full">
                  <div className="w-12 h-12 rounded-lg bg-brand/10 flex items-center justify-center mb-4">
                    {m.icon}
                  </div>
                  <h3 className="text-base font-semibold text-dark mb-2">{m.name}</h3>
                  <p className="text-sm text-muted-brand mb-3">{m.delivers}</p>
                  <p className="text-xs text-muted-brand font-medium border-t border-border-custom pt-3">
                    {m.who}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* FAQs */}
      <FadeIn>
        <FAQSection faqs={edudronFaqs} />
      </FadeIn>

      {/* Final CTA */}
      <FadeIn>
        <CTASection
          title="See EduDron in action"
          description="Book a walkthrough with the Datagami team and see EduDron with your own courses and classes."
          buttonText="Request a Demo"
          buttonHref="/contact"
          variant="dark"
        />
      </FadeIn>
    </>
  )
}
