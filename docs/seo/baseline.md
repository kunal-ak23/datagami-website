# SEO and AI-search baseline: www.datagami.in

Measured on 23 December 2026 against the live site (production deploy of `main` at `f6d0ea7`). Raw output is in
`docs/seo/audits/2026-12-23/`. This document records the state before the `seo/ai-search-foundation` branch;
`measurement.md` compares it with the branch.

## Search Console (Domain property, read by the lead on 23 Dec 2026, last 90 days: 22 Sep to 21 Dec 2026)

| Measure | Value |
| --- | --- |
| Clicks | 282 |
| Impressions | 4,880 |
| CTR | 5.8% |
| Average position | 9 |
| Queries | 164 |
| Indexed pages | 48 |
| Not indexed | 71: page with redirect 32, 404 23, alternate with proper canonical 13, crawled not indexed 2, discovered not indexed 1 |
| Sitemap | https://www.datagami.in/sitemap.xml, submitted 29 Jul 2026, last read 15 Dec 2026, Success, 39 URLs discovered |

Top queries by impressions:

| Query | Impressions | Clicks | Position |
| --- | --- | --- | --- |
| edudron | 628 | 1 | 2.8 |
| datagami | 348 | 118 | 5.6 |
| finlearn institute | 278 | 1 | 7.1 |
| ibm ice | 166 | 0 | 5.0 |
| lms edudron | 57 | 0 | n/a |
| data gami | 56 | 23 | n/a |
| university industry partnership | 55 | 0 | 19.8 |
| clinomic centre for clinical research | 48 | 0 | 10.1 |
| how important are industry partnerships in boosting university employability rates? | 40 | 0 | 9.7 |
| ibm ice program | 38 | 2 | n/a |
| ibm innovation centre for education | 33 | 0 | 5.0 |
| student employability | 24 | 0 | 70.4 |
| clinomic | 19 | 1 | n/a |
| skill based program short term | 16 | 0 | 24.5 |
| scalable encrypted lms in ludhiana / vadodara | about 13 each | 0 | about 40 |
| how to measure roi of academic-industry joint ventures? | 10 | 0 | 4.6 |
| ibm ice full form | 8 | 0 | n/a |

Top pages: `/` 183 clicks / 1,193 impressions; `/about` 21 / 900; `/services/education/ibm-ice` 15 / 787;
`/services/education/short-term-courses` 14 / 514; `/services/hiring/talent-acquisition` 12 / 517;
`/services/products/edudron-lms` 9 / 1,115 (position 6.5, CTR 0.8%); `https://datagami.in/` (apex) 7 / 850;
`/services/education/finlearn` 6 / 864; `/blog/agentic-ai-projects-engineering-students` 6 / 103; `/services` 4 / 630.

What this says:

- Branded demand is mostly for **EduDron** (685 impressions for "edudron" and "lms edudron"), not for Datagami.
  Those searchers want the product site, so the EduDron page on datagami.in must say plainly what EduDron is and
  send people to www.edudron.com.
- Programme names (IBM ICE, FinLEARN, Clinomic) rank on page 1 with almost no clicks: titles and openings need
  to lead with the exact programme name and a direct answer.
- The apex `https://datagami.in/` still collects impressions. Checked today: `datagami.in/*` returns a 308 to the
  same path on `www.datagami.in`, and every page's canonical is the www URL, so this is historical data that should
  fade as Google recrawls. No change needed beyond keeping the Vercel domain redirect permanent.

### 404 URLs reported by Search Console, and what the branch does

Checked live on 23 Dec 2026. "Already redirects" means the live site already returns a 308; Search Console's
report is older than the redirect.

| URL | Live today | Branch action |
| --- | --- | --- |
| /programs/techlearn | 404 | 308 to /services/education/techlearn (same programme) |
| /programs/clinomic-center | 404 | 308 to /services/education/clinomic (same programme) |
| /course/certificate-program-in-bfsi | 404 | 308 to /services/education/finlearn (CP BFSI is described there) |
| /services/education | 404 | 308 to /services (the listing of all education programmes) |
| /blog/navigating-new-education-policies-a-roadmap-for-universities | 404 | 308 to /blog/navigating-education-policies-roadmap (same article) |
| /blog/navigating-new-education-policies-a-university-s-guide | 404 | 308 to /blog/navigating-new-education-policies (same article) |
| /blog/enhancing-student-employability-strategies-for-higher-education | 404 | 308 to /blog/enhancing-student-employability-strategies (same article) |
| /blog/measuring-impact-demonstrating-value-in-university-industry-partnerships | 404 | 308 to /blog/measuring-impact-university-industry-partnerships (same article) |
| /blog/leveraging-edtech-for-transformative-learning-experiences | 404 | 308 to /blog/leveraging-edtech-transformative-learning (same article) |
| /ibm-ice, /programs/ibm-ice | already redirects to /services/education/ibm-ice | none |
| /programs/finlearn | already redirects to /services/education/finlearn | none |
| /team | already redirects to /about | none |
| /course/technical-support-engineer | already redirects to /services/hiring/talent-acquisition | none (see note) |
| datagami.in/services/software/total-erp | already redirects to /services/products/total-erp | none |
| datagami.in/blog/boosting-student-employability-the-role-of-industry-collaboration | already redirects | none |
| datagami.in/services/education/techlearn/blockchain, /services/education/techlearn/blockchain | 404 | left as 404: no blockchain track today |
| /services/education/techlearn/chip-design | 404 | left as 404: no chip-design track today |
| /course/upistudy | 404 | left as 404: no current equivalent |
| /methodology | 404 | left as 404: no current equivalent |
| /$ | 404 | left as 404: malformed URL |
| https://dev-finlearn.datagami.in/ | TLS certificate error from this machine | not in this repo: the subdomain should be removed from DNS or redirected by whoever hosts it |

Note: the existing redirect from `/course/technical-support-engineer` (a course) to the recruitment page is not
a close match; consider letting it return 404 or 410 instead. Not changed here.

## Crawl of every URL in the live sitemap (39 URLs)

All 39 return 200, each has a self-referencing www canonical, one H1, a title and a meta description. No image
lacks an `alt` attribute; 54 images use `alt=""` (decorative logos and backgrounds). Columns: title and
description length (characters), schema types (excluding helper types), images / empty alt, internal / external
links, words.

| Path | Title | Desc | Schema types | Img | Links | Words |
| --- | --- | --- | --- | --- | --- | --- |
| `/` | 54 | 147 | FAQPage, LocalBusiness, Organization, WebSite | 55/2 | 15/2 | 918 |
| `/about` | 49 | 140 | BreadcrumbList, FAQPage, LocalBusiness, Organization, WebSite | 51/2 | 11/6 | 972 |
| `/blog` | 45 | 160 | BreadcrumbList, LocalBusiness, Organization, WebSite | 16/2 | 24/2 | 525 |
| `/contact` | 43 | 140 | BreadcrumbList, FAQPage, LocalBusiness, Organization, WebSite | 3/2 | 11/3 | 259 |
| `/gallery` | 59 | 134 | BreadcrumbList, LocalBusiness, Organization, WebSite | 13/0 | 20/2 | 261 |
| `/services` | 57 | 127 | BreadcrumbList, LocalBusiness, Organization, WebSite | 10/2 | 18/2 | 664 |
| `/services/education/aafm` | 56 | 133 | BreadcrumbList, FAQPage, ItemList, LocalBusiness, Organization, WebSite | 21/6 | 15/2 | 1370 |
| `/services/education/aafm/btech-ai-financial-engineering` | 54 | 142 | BreadcrumbList, Course, FAQPage, … | 6/2 | 14/2 | 876 |
| `/services/education/aafm/bba-global-banking-investment-management` | 52 | 146 | BreadcrumbList, Course, FAQPage, … | 6/2 | 14/2 | 814 |
| `/services/education/aafm/masters-business-finance-journalism` | 55 | 143 | BreadcrumbList, Course, FAQPage, … | 6/2 | 14/2 | 640 |
| `/services/education/aafm/masters-wealth-management-investment-banking` | 53 | 145 | BreadcrumbList, Course, FAQPage, … | 6/2 | 14/2 | 629 |
| `/services/education/clinomic` | 60 | 156 | BreadcrumbList, Course, FAQPage, … | 3/2 | 11/2 | 402 |
| `/services/education/finlearn` | 59 | 147 | BreadcrumbList, Course, FAQPage, … | 27/2 | 13/2 | 1796 |
| `/services/education/ibm-ice` | 43 | 157 | BreadcrumbList, Course, FAQPage, … | 31/2 | 11/2 | 856 |
| `/services/education/short-term-courses` | 59 | 145 | BreadcrumbList, Course, FAQPage, … | 9/2 | 11/2 | 1327 |
| `/services/education/techlearn` | 66 | 124 | BreadcrumbList, Course, FAQPage, … | 3/2 | 15/2 | 527 |
| `/services/education/techlearn/ai-data-science` | 62 | 113 | BreadcrumbList, Course, … | 3/2 | 11/2 | 469 |
| `/services/education/techlearn/ai-financial-engineering` | 56 | 139 | BreadcrumbList, Course, … | 3/2 | 11/2 | 607 |
| `/services/education/techlearn/cloud-computing` | 46 | 98 | BreadcrumbList, Course, FAQPage, … | 3/2 | 11/2 | 531 |
| `/services/education/techlearn/cloud-cybersecurity` | 60 | 133 | BreadcrumbList, Course, … | 3/2 | 11/2 | 524 |
| `/services/hiring/consulting` | 51 | 120 | BreadcrumbList, … | 3/2 | 11/2 | 273 |
| `/services/hiring/student-placement` | 50 | 163 | BreadcrumbList, … | 3/2 | 11/2 | 280 |
| `/services/hiring/talent-acquisition` | 51 | 140 | BreadcrumbList, Service, … | 3/2 | 11/2 | 721 |
| `/services/products/edudron` | 59 | 157 | BreadcrumbList, FAQPage, Offer, SoftwareApplication, … | 17/2 | 11/2 | 1587 |
| `/services/products/total-erp` | 67 | 158 | BreadcrumbList, FAQPage, Offer, SoftwareApplication, … | 3/2 | 11/2 | 332 |
| `/services/software/enterprise-solutions` | 49 | 129 | BreadcrumbList, Service, … | 3/2 | 11/2 | 1223 |
| 13 blog posts (database) | 51–72 | 69–153 | Article, BreadcrumbList, Person, WebPage, … | 2/0 | 11–14 / 2–7 | 208–904 |

Structured data issues found:

- Organization `@id` was `https://www.datagami.in/#organization`, while edudron.com describes Datagami as
  `https://datagami.in/#organization`: two identifiers for one company. `datagami.in` redirects (308) to the same
  site, so the branch uses `https://datagami.in/#organization` on both sites.
- Nodes were separate blocks with inline copies of the organisation (provider names "Datagami Technology
  Services" and, on the enterprise page, "Datagami LLP"), not one connected graph. No WebPage node on most pages.
- BreadcrumbList left out the current page (the last crumb has no link, so it was dropped).
- EduDron and Total ERP carried an `Offer` with price 0 INR and InStock. Neither has a public price; EduDron
  states it has no public price list.
- FAQPage nodes were not tied to their page.

## Lighthouse (live, 23 Dec 2026, local Chrome)

Scores: performance / accessibility / best practices / SEO.

| Page | Mobile | Desktop | Mobile LCP / TBT |
| --- | --- | --- | --- |
| `/` | 83 / 100 / n/a* / 100 | 97 / 100 / 100 / 100 | 2.2 s / 610 ms |
| `/services/products/edudron` | 78 / 95 / 100 / 100 | 99 / 95 / 100 / 100 | 2.4 s / 870 ms |
| `/services/education/techlearn` | 90 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 2.6 s / 320 ms |
| `/services/education/ibm-ice` | 85 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 2.7 s / 460 ms |

\* Lighthouse returned no best-practices score for that run. EduDron accessibility 95: low-contrast module labels
(`text-brand/80`) and an `h4` after an `h2`.

## GEO Optimizer (live)

| Page | Score |
| --- | --- |
| `/` | 79 |
| `/services/products/edudron` | 79 |
| `/services/education/techlearn` | 77 |
| `/services/education/ibm-ice` | 77 |

Its main suggestions: no `/llms.txt`, no RSS feed, no publication or update dates on pages, few `sameAs` links.
Treated as hints only. Suggestions to add `/ai/*.json` files and WebMCP attributes were not followed: they are
not established standards.

## AI crawler access

`robots.txt` allows all user agents except `/admin/` and `/api/`. GPTBot, OAI-SearchBot, ChatGPT-User,
PerplexityBot, ClaudeBot, Google-Extended and Googlebot all receive 200 for `/robots.txt` and the home page. No
change made.

## Redirects, hosts and dead URLs

- `http://datagami.in` 308 to `https://datagami.in/` 308 to `https://www.datagami.in/` (two hops; the first is
  Vercel's HTTPS upgrade). `http://www.datagami.in` and `https://datagami.in/<path>` each redirect once to www.
- `/llms.txt` and `/blog/feed.xml`: 404 before the branch.
- `/services/education`, `/services/products`, `/services/hiring`, `/services/software`: 404. Only
  `/services/education` appears in Search Console; it now redirects to `/services`. The others are not linked.
- `lib/data/navigation.ts` lists `/privacy-policy` and `/terms-of-service`, which do not exist. That file is not
  rendered (the footer has its own list), so no live page links to them. **The site has no privacy policy page.**
- Clinomic page: the phone link was `tel:+911234567890`, a placeholder. Fixed to the company number.
- `/gallery` reads from the database at request time; it returns 500 when the database is unavailable (seen
  locally only; live is 200).

## Contradictions and unverifiable claims on the site

| Where | What | Status in branch |
| --- | --- | --- |
| EduDron page, home, products data | "Live proctor console with webcam tiles", "live webcam invigilation": edudron.com says still photos only, no video, no live monitoring | Fixed |
| EduDron page, home, products data | AI evaluation of essays, "10× faster course build", "replaces 3–5 tools", "7 login types" (and "six roles" elsewhere on the same page), administrator MFA, employer matching "live", simulations "live in production": not stated or contradicted on edudron.com | Fixed |
| Enterprise page | "5,000+ active learners (EduDron)"; edudron.com: 4,465 learners enrolled as on 7 Dec 2026 | Fixed |
| Home (software row) | "5,000+ active platform users", "5+ years operational", "3 countries served" | Not verified; left |
| About vs home vs enterprise | Founded 2019 (about) vs "5+ years operational" vs "Years since 2020" | Needs confirmation |
| Enterprise page schema | Provider "Datagami LLP" vs Private Limited everywhere else | Schema now points to the Organization; confirm whether an LLP exists |
| Student placement page | "10K+ students placed", "85% first-job placement"; services data "95% success rate"; home "10K+ students impacted" | Not verified; left |
| FinLEARN | "95% placement rate", "100% Placement Assistance", "Paid Industry Apprenticeships" vs "one internship per degree" (AAFM data) | Not verified; left |
| FinLEARN cards | "FinTech & Investment Banking" links to the Wealth Management masters; journalism shown as 42 credits / 630 hours vs 80 credits / 1,740 hours in AAFM data | Needs correction by the team |
| FinLEARN FAQ | Three programme names that differ from the four AAFM degrees | Needs correction |
| IBM ICE naming | "IBM Innovation Centre of Excellence" (programmes data) vs "IBM Innovation Centre for Education" (page) | Needs correction |
| Short-term courses | Calls the 5 Nov 2024 UGC skill-course guidelines "the official framework"; UGC minutes show they were put out for comments. "NSQF level 4.5+" vs the guidelines' NCrF level 4.5 | Needs checking |
| Clinomic | "95% placement", "500+ placements" | Not verified; left |
| Talent acquisition | "7 staffing models" with four listed; home lists contract-to-hire, the page does not | Needs confirmation |
| Company address | edudron.com gives "309, Crescent Business Square, Khairani Rd, Saki Naka"; datagami.in gives "205, 2nd Floor, Trade Corner, Sakinaka Junction, Saki Vihar Rd, Andheri East" (same PIN) | Needs confirmation; one site must change |

## Thin or overlapping pages: proposal (nothing deleted)

| URL | Words | Proposal |
| --- | --- | --- |
| /blog/boosting-student-employability-industry-collaboration | 208 | Merge into /blog/enhancing-student-employability-strategies and redirect after review of its Search Console history ("student employability" ranks at 70) |
| /blog/leveraging-ai-higher-education-ethics | 224 | Expand with sources, or merge into /blog/ai-curriculum-checklist-indian-universities |
| /blog/measuring-impact-university-industry-partnerships | 225 | Expand: "how to measure roi of academic-industry joint ventures?" ranks at 4.6 with no clicks |
| /blog/navigating-new-education-policies and /blog/navigating-education-policies-roadmap | 572 / 576 | Same subject twice: merge into one and redirect the other |
| /blog/bridging-gap-industry-academia-partnerships and /blog/industry-academia-partnership-implementation-plan | 577 / 890 | Overlap; merge the shorter into the 90-day plan ("university industry partnership" ranks at 19.8) |
| /services/hiring/consulting | 273 | Expand with real engagement types, or fold into /services |
| /services/hiring/student-placement | 280 | Expand, and replace unverified figures |
| /services/products/total-erp | 332 | Expand with module detail the team can confirm |
