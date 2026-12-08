import type { Metadata } from "next"
import Breadcrumbs from "@/components/layout/breadcrumbs"
import { HeroDark } from "@/components/sections/hero-dark"
import { SectionHeader } from "@/components/sections/section-header"
import { CTASection } from "@/components/sections/cta-section"
import { FAQSection } from "@/components/sections/faq-section"
import { generateCourseSchema } from "@/lib/schemas/course"
import {
  TrendingUp, Users, Target, GraduationCap, FlaskConical, BadgeCheck, CheckCircle,
  Network, ShieldCheck, Brain, Code2, Terminal, MessageSquare, Globe,
  UserCheck, Building2, Mic, Briefcase, Trophy, Lightbulb, BarChart3, ClipboardList,
} from "lucide-react"

import { FadeIn } from "@/components/motion/fade-in"
import { StaggerChildren, StaggerItem } from "@/components/motion/stagger-children"

export const metadata: Metadata = {
  title: "Cisco Networking Academy Programme for Universities",
  description:
    "Bring Cisco Networking Academy into your degree programmes. Cisco curriculum in networking, cybersecurity, AI and programming, taught by certified experts, with placement preparation.",
  alternates: {
    canonical: "https://www.datagami.in/services/education/cisco-networking-academy",
  },
  openGraph: {
    title: "Cisco Networking Academy Programme for Universities | Datagami",
    description:
      "Cisco curriculum, built into your degrees. Taught by certified experts, from the first semester to the placement drive.",
    images: ["/images/site/cisco-networking-academy-desktop.jpg"],
  },
}

const heroStats = [
  { value: "28M+", label: "Learners worldwide" },
  { value: "7", label: "Learning tracks" },
  { value: "33", label: "Certification-aligned courses" },
  { value: "30+", label: "Partner universities" },
]

const problem = [
  { icon: <TrendingUp className="size-6 text-brand" />, title: "Technology moves faster than syllabi", description: "Networks, cloud, security and AI change every year. Syllabus revisions take longer." },
  { icon: <Users className="size-6 text-brand" />, title: "Employers hire for proven skills", description: "Recruiters look for hands-on ability and recognised credentials, not marks alone." },
  { icon: <Target className="size-6 text-brand" />, title: "Cisco closes the gap", description: "Cisco designs its curriculum around real job roles, and Datagami builds it into the degree students already study." },
]

const whatSetsApart = [
  { icon: <GraduationCap className="size-7 text-brand" />, title: "Built into the degree", description: "Cisco courses are mapped to subjects already in your syllabus, one per semester. No add-on timetable, no extra burden on students." },
  { icon: <FlaskConical className="size-7 text-brand" />, title: "Learning by doing", description: "Cisco Packet Tracer simulations, virtual labs and real equipment, with projects reviewed by experts." },
  { icon: <BadgeCheck className="size-7 text-brand" />, title: "Credentials employers recognise", description: "Students earn Cisco course certificates and digital badges, and prepare for industry certifications such as CCNA." },
]

const tracks = [
  { icon: <Network className="size-6 text-brand" />, name: "Networking", courses: "Networking Essentials, CCNA (3 courses), CCNP Enterprise", prepares: "CCNA certification; Network Administrator and Network Engineer roles" },
  { icon: <ShieldCheck className="size-6 text-brand" />, name: "Cybersecurity", courses: "Cybersecurity Essentials, CyberOps Associate, Ethical Hacker, Security Operations with Splunk", prepares: "Cisco Certified Cybersecurity Associate; SOC and cybersecurity analyst roles" },
  { icon: <Brain className="size-6 text-brand" />, name: "AI and Data Science", courses: "Introduction to Modern AI, Generative AI Skills, Data Analytics Essentials, Data Science Essentials with Python", prepares: "Data and AI roles" },
  { icon: <Code2 className="size-6 text-brand" />, name: "Programming", courses: "Python, C, C++ and JavaScript Essentials, up to Advanced", prepares: "Software development roles" },
  { icon: <Terminal className="size-6 text-brand" />, name: "IT and Linux", courses: "IT Support Essentials, Linux Essentials, Linux 1 and 2", prepares: "IT support and systems roles" },
  { icon: <MessageSquare className="size-6 text-brand" />, name: "Professional Skills", courses: "English for IT, Entrepreneurship, Career Preparation", prepares: "Workplace communication and job readiness" },
  { icon: <Globe className="size-6 text-brand" />, name: "Digital Literacy", courses: "Digital Awareness, Digital Safety and Security", prepares: "Confident, safe use of digital tools" },
]

const degrees = ["B.Tech / B.E. (CSE, IT, ECE, AI & DS, Cyber Security)", "BCA", "B.Sc (IT / CS)", "MCA", "M.Sc (IT / CS)"]

const pathways = [
  { programme: "4-year B.Tech / B.E.", detail: "Semesters 1–8: one Cisco course per semester, mapped by specialisation" },
  { programme: "3-year degree (BCA, B.Sc)", detail: "Semesters 1–6: one Cisco course per semester, mapped by specialisation" },
]

const examplePathway = [
  "Python Essentials 1",
  "Networking Essentials",
  "Linux Essentials",
  "Cybersecurity Essentials",
  "CCNA: Introduction to Networks",
  "CyberOps Associate",
  "Ethical Hacker",
  "Security Operations with Splunk",
]

const components = [
  { icon: <UserCheck className="size-6 text-brand" />, title: "Direct-to-Student (D2S) delivery", description: "Datagami subject experts teach your students directly. Every trainer is certified in each subject they teach and is a certified trainer." },
  { icon: <Building2 className="size-6 text-brand" />, title: "Academy set-up", description: "We register and set up your Cisco Networking Academy, and map courses to your curriculum and specialisations." },
  { icon: <FlaskConical className="size-6 text-brand" />, title: "Hands-on labs", description: "Packet Tracer simulations, virtual labs and real configuration work in every course." },
  { icon: <Mic className="size-6 text-brand" />, title: "Guest lectures", description: "Sessions with industry practitioners on current tools, roles and hiring trends." },
  { icon: <Briefcase className="size-6 text-brand" />, title: "Projects and capstones", description: "Real-world projects that students can show to recruiters." },
  { icon: <ClipboardList className="size-6 text-brand" />, title: "Bootcamps and final assessments", description: "Focused revision and practice before each Cisco assessment." },
  { icon: <Trophy className="size-6 text-brand" />, title: "Hackathons and ideathons", description: "Competitions that build teamwork, problem-solving and presentation skills." },
  { icon: <Lightbulb className="size-6 text-brand" />, title: "Company-specific preparation", description: "Self-paced courses aligned to the hiring process of specific recruiters." },
  { icon: <BarChart3 className="size-6 text-brand" />, title: "Progress reporting", description: "Attendance, scores and completion tracked on EduDron and shared with the university." },
]

const studentOutcomes = [
  "Job-ready technical skills in networking, cybersecurity, AI, data and programming",
  "Soft skills: communication, teamwork, problem-solving and professional English",
  "Cisco certificates and digital badges recognised by employers",
  "A project portfolio and preparation for specific recruiters",
  "Readiness for industry certification exams",
]

const universityOutcomes = [
  "A Cisco Networking Academy built into existing degrees",
  "Stronger placement outcomes and recruiter interest",
  "Curriculum aligned with industry, refreshed by Cisco",
  "Certified subject experts, without extra faculty load",
  "Clear progress reporting every semester",
]

const ciscoFaqs = [
  {
    question: "What is Cisco Networking Academy?",
    answer: "Cisco's global IT and cybersecurity education programme, used by more than 28 million learners. It offers courses in networking, cybersecurity, AI, data, programming and professional skills.",
  },
  {
    question: "Is this an add-on certificate course?",
    answer: "No. Cisco courses are integrated into the degree, with one course each semester mapped to the student's specialisation.",
  },
  {
    question: "Who teaches the courses?",
    answer: "Datagami subject experts, under our Direct-to-Student (D2S) model. Every trainer is certified in the subject they teach and is a certified trainer.",
  },
  {
    question: "How are students assessed?",
    answer: "Assessment follows the university's terms, since the university awards the degree. Additional Cisco assessments let students earn Cisco certificates and digital badges.",
  },
  {
    question: "Which degree programmes can include it?",
    answer: "B.Tech / B.E., BCA, B.Sc (IT / CS), MCA and M.Sc programmes. Courses are mapped to each specialisation.",
  },
  {
    question: "How long does it take to launch?",
    answer: "The programme can start in the first semester after the university's go-ahead. Datagami handles Academy set-up, course mapping and trainer allocation.",
  },
]

const courseSchema = generateCourseSchema({
  name: "Cisco Networking Academy Programme for Universities",
  description:
    "Cisco Networking Academy courses in networking, cybersecurity, AI, data and programming, integrated into university degrees and taught by certified Datagami experts.",
  provider: "Datagami Technology Services",
  url: "/services/education/cisco-networking-academy",
})

export default function CiscoNetworkingAcademyPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(courseSchema) }} />

      {/* Breadcrumbs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Services", href: "/services" },
            { label: "Education", href: "/services#education" },
            { label: "Cisco Networking Academy" },
          ]}
        />
      </div>

      {/* Hero */}
      <HeroDark
        heading="Cisco Networking Academy"
        subtitle="Cisco curriculum, built into your degrees. Taught by certified experts, from the first semester to the placement drive."
        accentColor="text-brand"
        badgeText="Cisco Networking Academy Partner"
        stats={heroStats}
        ctaText="Partner With Us"
        ctaHref="/contact"
        backgroundImage="/images/site/cisco-networking-academy-desktop.jpg"
        logoSrc="/images/cisco-networking-academy/cisco-networking-academy-partner.png"
        logoAlt="Cisco Networking Academy Partner"
        align="center"
      />

      {/* The problem */}
      <section className="py-16 bg-alt">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <SectionHeader title="Degrees alone don't make graduates job-ready" />
          </FadeIn>
          <StaggerChildren className="grid md:grid-cols-3 gap-6">
            {problem.map((s) => (
              <StaggerItem key={s.title}>
                <div className="glass-card dark:liquid-glass rounded-xl p-5 hover:shadow-brand-md transition-all flex items-start gap-4 h-full">
                  <div className="w-12 h-12 rounded-xl bg-brand/10 flex items-center justify-center shrink-0">{s.icon}</div>
                  <div>
                    <h3 className="text-base font-semibold text-dark mb-1">{s.title}</h3>
                    <p className="text-sm text-muted-brand">{s.description}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* What sets it apart */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <SectionHeader title="What sets it apart" />
          </FadeIn>
          <StaggerChildren className="grid md:grid-cols-3 gap-6">
            {whatSetsApart.map((s) => (
              <StaggerItem key={s.title}>
                <div className="glass-card dark:liquid-glass rounded-xl p-7 hover:shadow-brand-md transition-all h-full">
                  <div className="w-14 h-14 rounded-xl bg-brand/10 flex items-center justify-center mb-4">{s.icon}</div>
                  <h3 className="text-lg font-semibold text-dark mb-2">{s.title}</h3>
                  <p className="text-sm text-muted-brand">{s.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* Specialisation tracks */}
      <section className="py-16 bg-alt">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <SectionHeader title="Specialisation tracks" description="Seven tracks, from first-semester foundations to advanced, certification-aligned courses." />
          </FadeIn>
          <FadeIn>
            <div className="glass-card dark:liquid-glass rounded-2xl p-5 mb-12 max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-x-10 gap-y-3 text-center">
              <span className="flex items-center gap-2"><span className="text-xl font-bold text-brand">7</span><span className="text-sm text-muted-brand">Tracks</span></span>
              <span className="flex items-center gap-2"><span className="text-xl font-bold text-brand">4</span><span className="text-sm text-muted-brand">Levels</span></span>
              <span className="flex items-center gap-2"><span className="text-xl font-bold text-brand">90+</span><span className="text-sm text-muted-brand">Courses and modules</span></span>
            </div>
          </FadeIn>
          <StaggerChildren className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {tracks.map((t) => (
              <StaggerItem key={t.name}>
                <div className="glass-card dark:liquid-glass rounded-xl p-5 hover:shadow-brand-md transition-all h-full flex flex-col">
                  <div className="w-12 h-12 rounded-lg bg-brand/10 flex items-center justify-center mb-3">{t.icon}</div>
                  <h3 className="text-base font-semibold text-dark mb-2">{t.name}</h3>
                  <p className="text-sm text-muted-brand mb-3">{t.courses}</p>
                  <p className="text-xs font-semibold text-brand mt-auto">{t.prepares}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* Integrated into the degree */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <SectionHeader title="Integrated into your degree programmes" description="Cisco courses become part of the degree itself, with credits, timetables and assessment set by the university. It is not an add-on certificate." />
          </FadeIn>
          <FadeIn>
            <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto mb-14">
              {degrees.map((d) => (
                <span key={d} className="inline-flex items-center gap-2 glass-card dark:liquid-glass rounded-full px-5 py-2.5 text-sm font-semibold text-dark">
                  <GraduationCap className="size-4 text-brand" /> {d}
                </span>
              ))}
            </div>
          </FadeIn>

          <FadeIn>
            <h3 className="text-2xl font-bold text-dark mb-2 text-center">One Cisco course every semester</h3>
            <p className="text-muted-brand text-center max-w-3xl mx-auto mb-8">
              Each semester carries one Cisco course, mapped to the student&apos;s specialisation. The pathway runs from foundations in the first year to advanced, certification-aligned courses in the final year.
            </p>
          </FadeIn>
          <StaggerChildren className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-10">
            {pathways.map((p) => (
              <StaggerItem key={p.programme}>
                <div className="glass-card dark:liquid-glass rounded-xl p-6 h-full">
                  <h4 className="text-base font-semibold text-dark mb-1">{p.programme}</h4>
                  <p className="text-sm text-muted-brand">{p.detail}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerChildren>

          <FadeIn>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-brand mb-4">Example pathway · Cyber Security, B.Tech</h4>
          </FadeIn>
          <StaggerChildren className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
            {examplePathway.map((course, i) => (
              <StaggerItem key={course}>
                <div className="glass-card dark:liquid-glass rounded-lg p-4 h-full">
                  <p className="text-xs font-bold text-brand mb-1">SEM {i + 1}</p>
                  <p className="text-sm font-medium text-dark">{course}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerChildren>
          <FadeIn>
            <p className="text-sm text-muted-brand mt-6">
              Assessment follows university terms, since the university awards the degree. Students can take additional Cisco assessments to earn Cisco certificates and digital badges.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* What the programme includes */}
      <section className="py-16 bg-alt">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-10 items-start">
            <FadeIn>
              <SectionHeader
                title="What the programme includes"
                description="Datagami is a Cisco Instructor Training Centre (ITC) and an approved Academy Support Centre (ASC). We set up the Academy and deliver it end to end."
                align="left"
              />
              <figure className="glass-card dark:liquid-glass rounded-2xl p-3">
                <img src="/images/cisco-networking-academy/trainer.jpg" alt="A Datagami trainer guiding a student in a computer lab" className="w-full rounded-xl aspect-[4/5] object-cover" loading="lazy" />
              </figure>
            </FadeIn>
            <StaggerChildren className="lg:col-span-2 grid sm:grid-cols-2 gap-5">
              {components.map((c) => (
                <StaggerItem key={c.title}>
                  <div className="glass-card dark:liquid-glass rounded-xl p-6 hover:shadow-brand-md transition-all h-full">
                    <div className="w-12 h-12 rounded-xl bg-brand/10 flex items-center justify-center mb-4">{c.icon}</div>
                    <h3 className="text-base font-semibold text-dark mb-2">{c.title}</h3>
                    <p className="text-sm text-muted-brand">{c.description}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerChildren>
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 items-center mb-14">
            <FadeIn>
              <div className="w-14 h-14 rounded-xl bg-brand/10 flex items-center justify-center mb-5">
                <BadgeCheck className="size-7 text-brand" />
              </div>
              <h2 className="text-3xl font-bold text-dark mb-4">Globally recognised Cisco credentials</h2>
              <p className="text-muted-brand">
                Students who complete the additional Cisco assessments earn Cisco course certificates and verifiable digital badges they can add to their resume and LinkedIn profile. Certification-aligned courses prepare them for industry exams such as CCNA and Cisco Certified Cybersecurity Associate.
              </p>
            </FadeIn>
            <FadeIn>
              <figure className="glass-card dark:liquid-glass rounded-2xl p-3">
                <img src="/images/cisco-networking-academy/placement-interview.jpg" alt="A student in a placement interview" className="w-full rounded-xl aspect-[4/3] object-cover" loading="lazy" />
              </figure>
            </FadeIn>
          </div>

          {/* Outcomes */}
          <FadeIn>
            <SectionHeader title="Outcomes" />
          </FadeIn>
          <StaggerChildren className="grid md:grid-cols-2 gap-6">
            {[
              { title: "For students", points: studentOutcomes },
              { title: "For the university", points: universityOutcomes },
            ].map((group) => (
              <StaggerItem key={group.title}>
                <div className="glass-card dark:liquid-glass rounded-xl p-7 h-full">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-brand mb-4">{group.title}</h3>
                  <div className="space-y-3">
                    {group.points.map((p) => (
                      <div key={p} className="flex items-start gap-3">
                        <CheckCircle className="size-5 text-brand shrink-0 mt-0.5" />
                        <span className="text-sm text-dark">{p}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* FAQs */}
      <FadeIn>
        <FAQSection faqs={ciscoFaqs} />
      </FadeIn>

      {/* CTA */}
      <FadeIn>
        <CTASection
          title="Bring Cisco Networking Academy to your institution"
          description="Give your students Cisco skills and credentials as part of their degree, taught by certified experts from the first semester to placement."
          buttonText="Partner With Us"
          buttonHref="/contact"
          variant="primary"
        />
      </FadeIn>
    </>
  )
}
