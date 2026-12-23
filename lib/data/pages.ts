import type { MetadataRoute } from 'next'
import { courseId, EDUDRON_SOFTWARE_ID, serviceId, softwareId } from '@/lib/seo'

/**
 * Every public, indexable page that is not a blog post. The sitemap, the WebPage and BreadcrumbList
 * structured data and /llms.txt are all built from this list, so a new page needs an entry here
 * (`npm run check:seo` fails when a route is missing).
 *
 * `updated` is the date of the last commit that changed the page's file or the data files it reads
 * (see `npm run seo:dates`). Change it only when the words or facts on the page change, not for styling or
 * refactors: search engines ignore lastmod dates that move on every build.
 */
export type PageEntry = {
  path: string
  /** Short name, used in breadcrumbs and in /llms.txt. */
  name: string
  /** ISO date (YYYY-MM-DD) of the last change to the page's visible content. */
  updated: string
  priority: number
  freq: NonNullable<MetadataRoute.Sitemap[number]['changeFrequency']>
  /** schema.org page type. Defaults to WebPage. */
  type?: 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage'
  /** @id of the page's main subject (a Course, Service or SoftwareApplication node). */
  about?: string
  /** Group heading in /llms.txt. */
  section: 'Company' | 'Education programmes' | 'Platforms' | 'Hiring and consulting' | 'Enterprise software'
  /** One factual line for /llms.txt. */
  summary: string
}

export const PAGES: PageEntry[] = [
  { path: '/', name: 'Home', updated: '2026-12-23', priority: 1, freq: 'monthly', section: 'Company', summary: 'What Datagami does: degree-integrated education programmes, the EduDron platform, recruitment and staffing, and custom enterprise software for universities and businesses in India.' },
  { path: '/about', name: 'About', updated: '2026-12-23', priority: 0.8, freq: 'monthly', type: 'AboutPage', section: 'Company', summary: 'Datagami Technology Services Private Limited: mission, values, leadership and university partners.' },
  { path: '/contact', name: 'Contact', updated: '2026-12-04', priority: 0.7, freq: 'yearly', type: 'ContactPage', section: 'Company', summary: 'Mumbai office address, email query@datagami.in, phone numbers and office hours (Monday to Friday, 9 AM to 6 PM IST).' },
  { path: '/gallery', name: 'Gallery', updated: '2026-12-04', priority: 0.4, freq: 'monthly', type: 'CollectionPage', section: 'Company', summary: 'Photos of university partnerships, IBM ICE collaborations, student events and training sessions.' },
  { path: '/services', name: 'Services', updated: '2026-12-23', priority: 0.9, freq: 'monthly', type: 'CollectionPage', section: 'Company', summary: 'Every Datagami service in one place: education programmes, EduDron, Total ERP, hiring, consulting and enterprise software.' },

  { path: '/services/education/techlearn', name: 'TechLEARN', updated: '2026-12-04', priority: 0.9, freq: 'monthly', about: courseId('/services/education/techlearn'), section: 'Education programmes', summary: 'Cloud, cyber security, AI, data science and financial engineering specialisations that universities embed into BSc, BCA, B.Tech or MCA degrees.' },
  { path: '/services/education/techlearn/ai-data-science', name: 'AI & Data Science', updated: '2026-12-04', priority: 0.7, freq: 'monthly', about: courseId('/services/education/techlearn/ai-data-science'), section: 'Education programmes', summary: 'TechLEARN degree specialisation in applied AI and data science: Python, SQL, generative AI, BI, cloud and MLOps.' },
  { path: '/services/education/techlearn/ai-financial-engineering', name: 'AI & Financial Engineering', updated: '2026-12-03', priority: 0.7, freq: 'monthly', about: courseId('/services/education/techlearn/ai-financial-engineering'), section: 'Education programmes', summary: 'TechLEARN degree specialisation combining machine learning with markets, derivatives and valuation.' },
  { path: '/services/education/techlearn/cloud-computing', name: 'Cloud Computing with AI', updated: '2026-12-04', priority: 0.7, freq: 'monthly', about: courseId('/services/education/techlearn/cloud-computing'), section: 'Education programmes', summary: 'TechLEARN programme on cloud platforms and AI-driven infrastructure management across AWS, Azure and Google Cloud.' },
  { path: '/services/education/techlearn/cloud-cybersecurity', name: 'Cloud Computing & Cyber Security', updated: '2026-12-03', priority: 0.7, freq: 'monthly', about: courseId('/services/education/techlearn/cloud-cybersecurity'), section: 'Education programmes', summary: 'TechLEARN degree programme covering multi-cloud, DevSecOps, ethical hacking and security operations.' },
  { path: '/services/education/ibm-ice', name: 'IBM ICE', updated: '2026-12-04', priority: 0.9, freq: 'monthly', about: courseId('/services/education/ibm-ice'), section: 'Education programmes', summary: 'IBM Innovation Centre for Education (IBM ICE) specialisations, project-based learning and IBM digital badges embedded into university degrees.' },
  { path: '/services/education/aafm', name: 'AAFM Programmes', updated: '2026-12-04', priority: 0.9, freq: 'monthly', type: 'CollectionPage', section: 'Education programmes', summary: 'Four finance degree programmes offered with AAFM India, with NISM exams and a centre on campus.' },
  { path: '/services/education/aafm/btech-ai-financial-engineering', name: 'B.Tech AI with Financial Engineering', updated: '2026-12-04', priority: 0.7, freq: 'monthly', about: courseId('/services/education/aafm/btech-ai-financial-engineering'), section: 'Education programmes', summary: 'A 4-year, 160-credit B.Tech in AI with Financial Engineering, with AAFM India, IBM AI courses and NISM exams.' },
  { path: '/services/education/aafm/bba-global-banking-investment-management', name: 'BBA Global Banking & Investment Management', updated: '2026-12-04', priority: 0.7, freq: 'monthly', about: courseId('/services/education/aafm/bba-global-banking-investment-management'), section: 'Education programmes', summary: 'A 3-year, 120-credit BBA in Global Banking and Investment Management, with CWM, CIOB and NISM certifications.' },
  { path: '/services/education/aafm/masters-business-finance-journalism', name: 'Masters in Business & Finance Journalism', updated: '2026-12-04', priority: 0.7, freq: 'monthly', about: courseId('/services/education/aafm/masters-business-finance-journalism'), section: 'Education programmes', summary: 'A 2-year, 80-credit Masters in Business and Finance Journalism, with AAFM India, newsroom practice and NISM exams.' },
  { path: '/services/education/aafm/masters-wealth-management-investment-banking', name: 'Masters in Wealth Management & Investment Banking', updated: '2026-12-04', priority: 0.7, freq: 'monthly', about: courseId('/services/education/aafm/masters-wealth-management-investment-banking'), section: 'Education programmes', summary: 'A 2-semester, 60-credit Masters in Wealth Management and Investment Banking with Fintech.' },
  { path: '/services/education/finlearn', name: 'FinLEARN', updated: '2026-12-04', priority: 0.9, freq: 'monthly', about: courseId('/services/education/finlearn'), section: 'Education programmes', summary: 'Integrated BFSI and finance degree programmes and short-term certifications for UG and PG students, in association with AAFM.' },
  { path: '/services/education/clinomic', name: 'Clinomic', updated: '2026-12-23', priority: 0.8, freq: 'monthly', about: courseId('/services/education/clinomic'), section: 'Education programmes', summary: 'A 6-month clinical research training programme covering GCP, data management, regulatory affairs and pharmacovigilance, with placement assistance.' },
  { path: '/services/education/short-term-courses', name: 'Skill-Based Short-Term Courses', updated: '2026-12-03', priority: 0.8, freq: 'monthly', about: courseId('/services/education/short-term-courses'), section: 'Education programmes', summary: 'NEP 2020-aligned, credit-linked 45-hour skill courses for UG and PG students with mentored projects.' },

  { path: '/services/products/edudron', name: 'EduDron', updated: '2026-12-23', priority: 0.9, freq: 'monthly', about: EDUDRON_SOFTWARE_ID, section: 'Platforms', summary: 'EduDron, by Datagami: a platform for Indian colleges and universities covering learning, exams, admissions, campus administration, governance and career guidance. Product site: https://www.edudron.com' },
  { path: '/services/products/total-erp', name: 'Total ERP', updated: '2026-12-05', priority: 0.8, freq: 'monthly', about: softwareId('/services/products/total-erp'), section: 'Platforms', summary: 'Total ERP for higher education: admissions, academics, examinations, finance, HR and payroll, budgeting and library management.' },

  { path: '/services/hiring/talent-acquisition', name: 'Recruitment & Staffing', updated: '2026-12-03', priority: 0.8, freq: 'monthly', about: serviceId('/services/hiring/talent-acquisition'), section: 'Hiring and consulting', summary: 'Recruitment and staffing as a service: permanent, contract, project-based and executive hiring, from sourcing to onboarding.' },
  { path: '/services/hiring/student-placement', name: 'Student Placement', updated: '2026-12-03', priority: 0.7, freq: 'monthly', about: serviceId('/services/hiring/student-placement'), section: 'Hiring and consulting', summary: 'Placement support for programme graduates: profile building, skill assessment, employer matching and interview preparation.' },
  { path: '/services/hiring/consulting', name: 'Strategic Consulting', updated: '2026-12-03', priority: 0.7, freq: 'monthly', about: serviceId('/services/hiring/consulting'), section: 'Hiring and consulting', summary: 'Advisory for institutions, government bodies and enterprises designing or scaling workforce development programmes.' },

  { path: '/services/software/enterprise-solutions', name: 'Enterprise Software & Digital Solutions', updated: '2026-12-23', priority: 0.8, freq: 'monthly', about: serviceId('/services/software/enterprise-solutions'), section: 'Enterprise software', summary: 'Custom software engineering, AI-enabled platforms and managed infrastructure for institutions and enterprises.' },
]

export const getPage = (path: string) => PAGES.find((p) => p.path === path)

/** Home, then every registered ancestor of the path, then the page itself. */
export function trail(path: string): { name: string; path: string }[] {
  const parts = path.split('/').filter(Boolean)
  const out: { name: string; path: string }[] = [{ name: 'Home', path: '/' }]
  for (let i = 1; i <= parts.length; i++) {
    const p = '/' + parts.slice(0, i).join('/')
    const entry = getPage(p)
    if (entry) out.push({ name: entry.name, path: p })
  }
  return out
}
