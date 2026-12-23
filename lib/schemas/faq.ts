import { faqJsonLd, graph } from '@/lib/seo'

/** FAQPage for a page's visible questions; tied to the page's WebPage node when the path is known. */
export function generateFAQSchema(faqs: Array<{ question: string; answer: string }>, path?: string) {
  return graph(faqJsonLd(faqs, path))
}
