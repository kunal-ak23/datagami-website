# Measurement: before and after (23 December 2026)

"Before" is the live site (deploy of `main` at `f6d0ea7`). "After" is the `seo/ai-search-foundation` branch built
with `npm run build` and served locally with `next start` on the same day. Raw files are in `audits/2026-12-23/`.

## Site checks

| Check | Before (live) | After (branch, local) |
| --- | --- | --- |
| Registered pages with one H1, self canonical, title and description | 26 of 26 core pages | 25 of 25 (gallery skipped locally: needs the database) |
| Unique titles / descriptions | Yes / yes | Yes / yes |
| Structured data | Separate blocks; organisation copied inline with two different names; Offer at price 0 on EduDron and Total ERP | One connected `@graph` per page; Organization `https://datagami.in/#organization` shared with edudron.com; no Offer; WebPage and full BreadcrumbList on every registered page |
| Schema validation (schema.org vocabulary, all local pages) | n/a (validator could not read `@graph`) | 0 errors on 25 pages |
| `/llms.txt` | 404 | 200, built from the page registry |
| `/blog/feed.xml` (RSS) | 404 | 200 |
| Sitemap `lastmod` | Build time for every page | Real last-change date per page (`npm run seo:dates` compares with git) |
| Old URLs with a matching page that returned 404 | 9 | 0 (308 redirects) |
| Placeholder phone number | 1 (Clinomic) | 0 |
| EduDron claims contradicted by edudron.com | 9 (see baseline) | 0 |
| Draft articles | 0 | 5, all hidden in production (404, `noindex`, not in sitemap, feed or llms.txt) |
| `npm run check:seo` | n/a | 0 errors, 2 warnings (TechLEARN and Total ERP titles 66–67 characters with the site name) |
| `npm run build` | Passes | Passes |

Words and internal links on changed pages (crawl):

| Page | Words before | Words after | Internal links before | after |
| --- | --- | --- | --- | --- |
| `/` | 918 | 939 | 15 | 15 |
| `/about` | 972 | 1,110 | 11 | 18 |
| `/services` | 664 | 718 | 18 | 18 |
| `/services/products/edudron` | 1,587 | 1,658 | 11 | 11 |
| `/blog` | 525 | 116 | 24 | 11 |

The blog index shrinks locally because the 13 existing posts come from the database, which is not available on
this machine, and the three fake fallback posts were removed. On the live site the index will list the database
posts as before.

## Lighthouse

Scores: performance / accessibility / best practices / SEO. Accessibility, best practices and SEO are
comparable. **Performance is not**: the after runs used a local `next start` on a shared machine whose load
average was between 44 and 118 during the runs (no CDN, CPU contention), so they understate real performance.
Re-run performance on the live site after deployment.

| Page | Before mobile (live) | After mobile (local) | Before desktop (live) | After desktop (local) |
| --- | --- | --- | --- | --- |
| `/` | 83 / 100 / n/a / 100 | 71 / 100 / 100 / 100 | 97 / 100 / 100 / 100 | 98 / 100 / 100 / 100 |
| `/services/products/edudron` | 78 / **95** / 100 / 100 | 68 / **100** / 100 / 100 | 99 / **95** / 100 / 100 | 76 / **100** / 100 / 100 |
| `/services/education/techlearn` | 90 / 100 / 100 / 100 | 76 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/services/education/ibm-ice` | 85 / 100 / 100 / 100 | 89 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |

EduDron accessibility rose from 95 to 100 (contrast of module labels, heading order).

## GEO Optimizer

Before (live): home 79, EduDron 79, TechLEARN 77, IBM ICE 77. The tool audits public URLs only, so the after
score must be measured once the branch is live. The items it flagged that the branch addresses: `/llms.txt`,
RSS feed, dates on pages (sitemap `lastmod`, article dates), connected Organization entity.

## Search Console baseline (22 Sep to 21 Dec 2026)

282 clicks, 4,880 impressions, CTR 5.8%, average position 9; 48 pages indexed, 71 not indexed (23 of them 404).
Details in `baseline.md`. Compare the same 90-day window after deployment, and 28-day windows for the pages
changed here.

## Checks after deployment

These can only be measured on the live site once the branch is merged and deployed.

| Check | How | Expected |
| --- | --- | --- |
| Rich results | Google Rich Results Test on `/`, `/services/products/edudron`, `/services/education/ibm-ice`, one AAFM programme | Organization, FAQ, Course, SoftwareApplication, Breadcrumb detected, no errors |
| Redirects | `curl -I` on the nine URLs in baseline.md | 308 to the mapped page |
| `/llms.txt`, `/blog/feed.xml` | Fetch | 200; no draft article listed |
| Sitemap | Search Console, Sitemaps | Read without errors; 25 pages plus database posts |
| Drafts hidden | Fetch `/blog/credit-linked-skill-courses-nep-2020` on production | 404 |
| 404 report | Search Console, Pages, "Not found (404)" | The nine redirected URLs move to "Page with redirect" within a few weeks |
| Programme CTR | Search Console, Performance, filter by page, compare 28 days before and after | CTR on `/services/education/ibm-ice`, `/services/education/finlearn`, `/services/education/clinomic` rises from near 0 |
| EduDron query | Query "edudron" | Click-through to datagami.in may fall as people go to edudron.com; check edudron.com's own Search Console instead |
| Apex impressions | Page `https://datagami.in/` | Falls towards 0 |
| Lighthouse and GEO | Re-run the four pages on live, mobile and desktop | At least the local scores above |
| AI answers | Ask the buyer questions below in ChatGPT search, Perplexity, Google AI Mode and Copilot, monthly | Record whether Datagami or EduDron is named, the page cited, and whether the statement is correct |

## Buyer questions to track in AI search (monthly)

Record for each: the date, the assistant, whether Datagami or EduDron is mentioned, which URL is cited, and any
wrong statement (for example "live proctoring" or an undated user count).

Company and platform:

1. What is Datagami?
2. Who makes EduDron?
3. What is EduDron and is it an LMS or an ERP?
4. Does EduDron record video during online exams?
5. Which LMS do Indian universities use for degree-integrated programmes?
6. Is there an Indian LMS that issues verifiable certificates with QR codes?
7. What does Datagami's Total ERP cover for a university?

Programmes:

8. What is IBM ICE and what does IBM ICE stand for?
9. How does a university start an IBM ICE programme?
10. What is FinLEARN?
11. Which partner can help a university launch a BFSI degree in India?
12. What is the AAFM B.Tech in AI and Financial Engineering?
13. What is Clinomic Centre for Clinical Research Education?
14. Which clinical research courses in Mumbai offer placement assistance?
15. What should a clinical research course in India cover?
16. How can a university add a cloud computing or cyber security specialisation to its B.Tech?
17. What are credit-linked skill courses under NEP 2020?
18. How many hours make one credit for a skill course under the UGC framework?
19. Which companies provide industry-integrated degree programmes to Indian universities?

Hiring and placement:

20. What is recruitment as a service (RaaS) in India?
21. Should we hire permanent, contract or contract-to-hire staff?
22. Which recruitment partners in Mumbai offer contract staffing for IT roles?
23. How can a university improve campus placement with an industry partner?

Partnerships and planning:

24. How important are industry partnerships in boosting university employability rates?
25. How do you measure the ROI of an academic–industry partnership?
26. What should a university ask before signing an industry partnership for a degree programme?
27. How do NEP 2020 internships work in an undergraduate degree?
