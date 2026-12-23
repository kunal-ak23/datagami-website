import { PAGES } from '@/lib/data/pages'
import { publishedBlogEntries } from '@/lib/blog-posts'
import { absUrl, EDUDRON_SUMMARY, EDUDRON_URL } from '@/lib/seo'
import { company } from '@/lib/data/company'
import { mumbaiOfficeFullAddress } from '@/lib/data/office'

// A short, factual guide to the site for tools that read /llms.txt (https://llmstxt.org). It is a low-cost
// extra: no search engine has said it uses the file for ranking. Built from the page registry and published
// blog entries, so it stays in step with the site.
export const revalidate = 3600

const SECTIONS = ['Education programmes', 'Platforms', 'Hiring and consulting', 'Enterprise software', 'Company'] as const

export async function GET() {
  const posts = await publishedBlogEntries()
  const lines = [
    '# Datagami',
    '',
    `> ${company.companyName} (Datagami) is a Mumbai-based education and enterprise solutions partner for universities, institutions and businesses in India. It runs degree-integrated education programmes, builds the EduDron platform, provides recruitment and staffing, and develops custom enterprise software.`,
    '',
    'Facts, as stated on the linked pages:',
    '',
    `- Legal name: ${company.companyName}. Office: ${mumbaiOfficeFullAddress}. Email: ${company.email}. Phone: ${company.phones.join(', ')}.`,
    '- Education programmes for universities: TechLEARN (technology specialisations), IBM ICE, four AAFM finance degree programmes, FinLEARN (BFSI), Clinomic (clinical research) and skill-based short-term courses.',
    `- ${EDUDRON_SUMMARY} Product site: ${EDUDRON_URL}`,
    '- Services for businesses: recruitment and staffing, strategic consulting, Total ERP and custom enterprise software.',
    '- Engagements start with a free initial consultation, followed by a tailored proposal; the site publishes no price list.',
    '',
    ...SECTIONS.flatMap((section) => [
      `## ${section}`,
      '',
      ...PAGES.filter((p) => p.section === section).map((p) => `- [${p.name}](${absUrl(p.path)}): ${p.summary}`),
      '',
    ]),
    ...(posts.length
      ? ['## Articles', '', ...posts.map((p) => `- [${p.title}](${absUrl(`/blog/${p.slug}`)})${p.excerpt ? `: ${p.excerpt}` : ''}`), '']
      : []),
  ]
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
