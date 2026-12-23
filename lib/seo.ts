import { mumbaiOfficeAddress } from '@/lib/data/office'
import { company } from '@/lib/data/company'

/**
 * Structured data for datagami.in. Every node has a stable @id so the pages connect into one graph:
 *
 *   Organization (Datagami) ─brand→ Brand (EduDron, described on edudron.com)
 *   WebSite ─publisher→ Organization
 *   LocalBusiness (Mumbai office) ─parentOrganization→ Organization
 *   WebPage (one per URL) ─isPartOf→ WebSite, ─breadcrumb→ BreadcrumbList, ─about→ the page's main entity
 *   Course / Service / SoftwareApplication ─provider or publisher→ Organization
 *   FAQPage / Article ─isPartOf or mainEntityOfPage→ WebPage
 *
 * The Organization @id is https://datagami.in/#organization, the same identifier edudron.com uses for
 * Datagami, so both sites describe one company. datagami.in permanently redirects to www.datagami.in,
 * which is the canonical host for every page URL.
 */

export const SITE_URL = 'https://www.datagami.in'
export const ORG_ID = 'https://datagami.in/#organization'
export const WEBSITE_ID = `${SITE_URL}/#website`
export const OFFICE_ID = `${SITE_URL}/#mumbai-office`
export const LOGO_URL = `${SITE_URL}/images/logo/datagami-logo.webp`

/** EduDron's own site defines these nodes; datagami.in refers to them by the same @id. */
export const EDUDRON_URL = 'https://www.edudron.com'
export const EDUDRON_BRAND_ID = `${EDUDRON_URL}/#brand`
export const EDUDRON_SOFTWARE_ID = `${EDUDRON_URL}/#software`

/** Standard wording, taken from edudron.com. Use it wherever datagami.in describes EduDron in one sentence. */
export const EDUDRON_SUMMARY =
  'EduDron, by Datagami, is a platform for Indian colleges and universities covering learning, exams, admissions, campus administration, governance and career guidance.'

/** Absolute URL for a site path, matching the canonical (no trailing slash; the homepage is the bare origin). */
export const absUrl = (path: string) => (path === '/' ? SITE_URL : `${SITE_URL}${path.replace(/\/$/, '')}`)
export const webPageId = (path: string) => `${absUrl(path)}#webpage`
export const courseId = (path: string) => `${absUrl(path)}#course`
export const serviceId = (path: string) => `${absUrl(path)}#service`
export const softwareId = (path: string) => `${absUrl(path)}#software`

/** Escape a JSON-LD payload so it cannot close the surrounding script tag. */
export const jsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c')

const founder = company.leadership.find((p) => /founder/i.test(p.title ?? ''))

export const organizationJsonLd = {
  '@type': 'Organization',
  '@id': ORG_ID,
  name: 'Datagami',
  legalName: company.companyName,
  alternateName: 'Datagami Technology Services',
  url: SITE_URL,
  logo: { '@type': 'ImageObject', url: LOGO_URL },
  description:
    'Datagami is a Mumbai-based education and enterprise solutions partner for universities, institutions and businesses in India: degree-integrated programmes, the EduDron platform, recruitment and staffing, and custom enterprise software.',
  slogan: company.tagline,
  email: company.email,
  telephone: ['+919702934397', '+917738170621'],
  address: { '@type': 'PostalAddress', ...mumbaiOfficeAddress },
  areaServed: { '@type': 'Country', name: 'India' },
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+919702934397',
    email: company.email,
    contactType: 'customer service',
    areaServed: 'IN',
    availableLanguage: ['English', 'Hindi'],
  },
  ...(founder
    ? {
        founder: {
          '@type': 'Person',
          name: founder.name,
          jobTitle: founder.title,
          ...(founder.linkedin ? { sameAs: [founder.linkedin] } : {}),
        },
      }
    : {}),
  knowsAbout: [
    'Education Technology',
    'Learning Management Systems',
    'ERP Implementation',
    'Artificial Intelligence & Data Science',
    'Financial Technology',
    'Cloud Computing',
    'Cybersecurity',
    'Recruitment & Staffing',
    'Enterprise Software Development',
  ],
  // Only profiles linked from the site itself (see components/layout/footer.tsx).
  sameAs: ['https://www.linkedin.com/company/datagami', 'https://www.instagram.com/datagami_/'],
  brand: {
    '@type': 'Brand',
    '@id': EDUDRON_BRAND_ID,
    name: 'EduDron',
    url: EDUDRON_URL,
    description: EDUDRON_SUMMARY,
  },
}

export const websiteJsonLd = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  name: 'Datagami',
  alternateName: 'Datagami Technology Services',
  url: SITE_URL,
  inLanguage: 'en-IN',
  publisher: { '@id': ORG_ID },
}

export const officeJsonLd = {
  '@type': 'LocalBusiness',
  '@id': OFFICE_ID,
  name: 'Datagami - Mumbai Office',
  image: LOGO_URL,
  url: `${SITE_URL}/contact`,
  telephone: '+919702934397',
  email: company.email,
  address: { '@type': 'PostalAddress', ...mumbaiOfficeAddress },
  parentOrganization: { '@id': ORG_ID },
  // Hours as stated on the contact page.
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '09:00',
    closes: '18:00',
  },
}

/** The site-wide nodes, rendered once from the root layout. */
export const siteGraph = {
  '@context': 'https://schema.org',
  '@graph': [organizationJsonLd, websiteJsonLd, officeJsonLd],
}

export type Crumb = { name: string; path: string }

export function breadcrumbJsonLd(items: Crumb[]) {
  const last = items[items.length - 1]
  return {
    '@type': 'BreadcrumbList',
    '@id': `${absUrl(last.path)}#breadcrumb`,
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: absUrl(it.path),
    })),
  }
}

export function webPageJsonLd({
  path,
  name,
  type = 'WebPage',
  description,
  dateModified,
  datePublished,
  about,
  image,
  breadcrumb = true,
}: {
  path: string
  name: string
  type?: string
  description?: string
  dateModified?: string
  datePublished?: string
  /** @id of the page's main subject; defaults to the Organization. */
  about?: string
  image?: string
  breadcrumb?: boolean
}) {
  return {
    '@type': type,
    '@id': webPageId(path),
    url: absUrl(path),
    name,
    ...(description ? { description } : {}),
    inLanguage: 'en-IN',
    isPartOf: { '@id': WEBSITE_ID },
    publisher: { '@id': ORG_ID },
    about: { '@id': about ?? ORG_ID },
    ...(breadcrumb && path !== '/' ? { breadcrumb: { '@id': `${absUrl(path)}#breadcrumb` } } : {}),
    ...(image ? { primaryImageOfPage: { '@type': 'ImageObject', url: new URL(image, SITE_URL).toString() } } : {}),
    ...(datePublished ? { datePublished } : {}),
    ...(dateModified ? { dateModified } : {}),
  }
}

export function faqJsonLd(faqs: { question: string; answer: string }[], path?: string) {
  return {
    '@type': 'FAQPage',
    ...(path ? { '@id': `${absUrl(path)}#faq`, isPartOf: { '@id': webPageId(path) } } : {}),
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  }
}

/** Wrap one or more nodes for a <script type="application/ld+json"> tag. */
export const graph = (...nodes: object[]) => ({ '@context': 'https://schema.org', '@graph': nodes })

/** A Service node for a service page; the description must come from the page itself. */
export function serviceJsonLd({ path, name, description, serviceType }: { path: string; name: string; description: string; serviceType?: string }) {
  return {
    '@type': 'Service',
    '@id': serviceId(path),
    name,
    ...(serviceType ? { serviceType } : {}),
    description,
    url: absUrl(path),
    provider: { '@id': ORG_ID },
    areaServed: { '@type': 'Country', name: 'India' },
    mainEntityOfPage: { '@id': webPageId(path) },
  }
}
