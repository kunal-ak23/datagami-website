# Project Specs — Datagami Website

## What the app does & who uses it
A marketing/content website for **Datagami** (an EdTech & digital-technology firm). Public
visitors (universities, students, businesses) browse services, programs, case studies, blog,
and gallery. Admins log in to manage blog posts, gallery items, and testimonials.

## Tech stack
- **Framework:** Next.js 15 (App Router) + React 19 + TypeScript
- **Styling:** Tailwind CSS v4, glass/liquid-glass design system (`globals.css`)
- **Database:** PostgreSQL via Prisma 7 (local: Docker container on port 5434)
- **Auth:** NextAuth v5 (admin only)
- **Storage:** Azure Blob Storage (images/media uploads)
- **Hosting:** Vercel

## Pages & flows
- **Public:** Home, Services (+ Education / Products / Hiring sub-pages), Case Studies, About,
  Gallery, Blog, Contact.
- **Authenticated:** `/admin/*` (blog, gallery, testimonials management).

## Data models (Prisma)
User, BlogPost, GalleryItem, Testimonial. Static content (programs, services, partners) lives
in `lib/data/*.ts`.

---

# Done — Short-Term Courses page
Shipped & merged (PR #1): new page at `/services/education/short-term-courses` under
Services → Programs, with deck content, testimonials, sample certificate, and nav wiring.

---

# Current Task — Rebuild the EduDron LMS page

## Goal
**Completely replace** the existing thin EduDron LMS page with a comprehensive, image-rich
product page that reflects what EduDron actually is: a **multi-tenant, white-label LMS** that
spans the whole learner journey — content, AI authoring, proctored exams, verified credentials,
business simulations, psychometric career mapping, and an integrated jobs portal. Content from
`LMS/EduDron LMS-Deck.pptx`; UI screenshots from the `LMS/` folder. Must stay **uniform** with
the rest of the site.

## Location
- **Route/file:** `app/services/products/edudron-lms/page.tsx` → `/services/products/edudron-lms` (existing route, rewritten)
- Already linked from navbar (Products) and `/services` — no nav change needed.

## Who uses it
University leadership, corporate L&D, and institutional partners evaluating the platform.

## Images (copied from `LMS/` into `public/images/edudron-lms/`, kebab-cased)
dashboard · ai-course-generation · job-simulation · leaderboard · psychometric-test ·
integrated-job-portal (+2) · verified-credentials (+2) · white-label-tenant-1 (+2) ·
mobile-app · exam-proctoring · logo

## Reused components / conventions
`HeroDark` (with stats), `Breadcrumbs`, `SectionHeader`, `StatsBar`, `FeatureGrid`,
`CTASection`, `FAQSection`, `FadeIn`, `StaggerChildren/StaggerItem`, glass cards, brand tokens,
SoftwareApplication JSON-LD. Screenshots shown in framed "browser" cards.

## Explicitly NOT on this page
No testimonials. No "Program in Action". No teaching methodology — those belong to the
short-term *course* page. This is a **product**: lead with capabilities and the roles offered.

## Page sections (from the deck)
1. **Hero** — "EduDron — one platform, the entire learner journey" + stats: 1 Platform · 7 Login Types · 10× Faster Build · 100% Branded. CTA: **Request a Demo**.
2. **Executive summary** — intro + admin **dashboard** screenshot
3. **What makes EduDron different** — 6 alternating image/text showcase rows, each with 3 sub-points + a real screenshot:
   Business Simulations (job-simulation, leaderboard) · AI-Assisted Authoring (ai-course-generation) ·
   Psychometric Career Mapping (psychometric-test) · Integrated Jobs Portal (integrated-job-portal) ·
   Verified Digital Credentials (verified-credentials ×2) · White-Label Multi-Tenancy (white-label-tenant ×2)
4. **Built for how institutions are organised** — the academic **branching**: Institutes → Classes → Sections → Batches, with bulk import and cohort transfers (NEW, per request)
5. **Exams & Evaluation** — **proctored exams** (4 proctoring modes, tab-switch/identity), and evaluation that is **instructor-led OR AI-reviewed** (instructor keeps final authority); **exam-proctoring** screenshot (NEW, per request)
6. **Reports & Analytics** — cross-cutting dashboards, engagement/completion metrics, results export, tamper-evident audit trail (NEW, per request)
7. **Who uses EduDron** — 7 role cards, each with a 1–2 line description (System Admin, Tenant Admin, Content Manager, Instructor, Support, Student, Employer)
8. **Mobile & offline** — **mobile-app** screenshot + native app / offline / jobs-portal points
9. **Platform at scale & security** — scale stats (10,000s learners/tenant, 1,000s concurrent exam, auto-scale) + data-isolation / RBAC / audit / encryption cards
10. **Premium modules** — grid of 8 opt-in modules (what it delivers · who it's for)
11. **FAQs** (refreshed) + a prominent **Request a Demo** CTA (also a mid-page demo CTA)

## Data
Page content defined inline in the page file (FinLEARN pattern). Also refresh the `edudronLms`
entry in `lib/data/products.ts` (tagline, description, features) so the `/services` product card
reflects the real product. No DB changes.

## "Done" looks like
Rewritten page renders at `/services/products/edudron-lms` with all sections + screenshots
(incl. reports/analytics, academic branching, proctored exams + instructor/AI evaluation),
matching site styling in light & dark mode; `/services` card updated; dev compiles clean; HTTP 200.

## Location & navigation
- **Route/file:** `app/services/education/short-term-courses/page.tsx` → `/services/education/short-term-courses`
- **Navbar:** new item "Short-Term Courses" under the **Programs** category in the Services dropdown (`components/layout/navbar.tsx`).
- **Services landing:** add a matching `ProgramCard` in the "Education Programs" grid (`app/services/page.tsx`).

## Data
Content is static and defined **inline in the page file** (same pattern as the FinLEARN page).
No database changes. No new Prisma models.

## Images (copied from `Short term course/` into `public/`)
- 4 LinkedIn testimonial screenshots → `public/images/testimonials/short-term/`
  (Dr. Amrita Baid More – Faculty; Clive Nelson Fernandes, Aastha Sagarkar, Radhika Yadav – MBA students, Medicaps University)
- Delivery photo collage → `public/images/short-term-courses/program-in-action.png`

## Reused components (for uniformity)
`HeroDark`, `Breadcrumbs`, `SectionHeader`, `StatsBar`, `CTASection`, `FadeIn`,
`StaggerChildren/StaggerItem`, glass cards, brand color tokens, `generateCourseSchema`,
metadata + OpenGraph block. Hero image reuses an existing asset
(`/images/hero/hero-students-collaborating.png`).

## Page sections (from the deck)
1. **Hero** — title + subtitle + 4 stats (10+ Domains, 45 hrs/Program, 3-Stage Assessment, 2-Way Mentorship)
2. **The Gap** — Academic Depth + Applied Layer = Career-ready graduates
3. **What Programs Deliver** — outcome highlights
4. **Program Objectives** — 6 objective cards
5. **Teaching Methodology** — 3-layer model (Faculty trained → Students taught → Project delivered)
6. **Train-the-Trainer (T3)** — structure + 4-step certification path
7. **Three-Stage Assessment Framework** — Unit Tests · Exam · Industry Project
8. **Certification & Recognition** — verifiable, QR-authenticated, NEP-2020 aligned
9. **Course Catalogue** — 9 domain categories
10. **Program in Action** — real delivery-photo collage from partner campus
11. **Testimonials** — 4 LinkedIn screenshots (faculty + students) as image cards
12. **Engagement Process** — 9-step timeline
13. **Why Datagami** — 6 reasons
14. **CTA** — "Let's build something together" → Contact

## Third-party services
None new. (Existing: Prisma/Postgres, NextAuth, Azure Blob.)

## "Done" looks like
- New page renders at `/services/education/short-term-courses` with all sections, matching site styling in light & dark mode.
- Linked from the Services dropdown (desktop + mobile) and the `/services` page.
- `npm run build` / dev compiles with no type or lint errors; page returns HTTP 200.

---

# Done — EduDron LMS page rebuild (merged, PR #2)

---

# Current Task — Rebuild Talent Acquisition into a Recruitment & Staffing service page

## Goal
Rebuild the thin `/services/hiring/talent-acquisition` page into a full **Recruitment & Staffing
(Recruitment-as-a-Service / RaaS)** service page from `recruitement services/Datagami Staffing
Services.docx`. **Same URL** (no broken links). Reposition the label to **"Recruitment & Staffing"**.

## Decisions (confirmed)
- Keep URL; reposition content + rename the nav label / services card to "Recruitment & Staffing".
- Stats are **doc-backed only**: 15+ Years Leadership · 8 Industries · 7 Staffing Models · End-to-End. (No invented placement/retention numbers.)

## Location & wiring
- **File:** `app/services/hiring/talent-acquisition/page.tsx` (rewritten; route unchanged)
- **Rename label "Talent Acquisition" → "Recruitment & Staffing"** in: `components/layout/navbar.tsx`,
  `lib/data/services.ts` (talentAcquisition.name), `lib/data/navigation.ts` (footer). The `/services`
  card uses `services[0].name`, so it updates automatically.

## Reused components / conventions
`HeroDark` (with stats), `Breadcrumbs`, `SectionHeader`, `CTASection`, `FadeIn`,
`StaggerChildren/StaggerItem`, glass cards, brand tokens. No images in the folder → reuse an
existing hero image + icon-based cards (no new screenshots).

## Page sections (from the doc)
1. **Hero** — "Recruitment & Staffing" / RaaS positioning + 4 doc-backed stats. CTA: Let's Connect.
2. **Overview** — Recruitment as a Service intro (future-ready teams; 15+ yrs led; tech + cultural fit)
3. **Staffing Capabilities** — 7 cards: Permanent Hiring · Contract & Temporary · Project-Based ·
   Executive & Leadership Search · Tech & Digital Talent Acquisition · Talent Sourcing & Assessment ·
   End-to-End Recruitment Support
4. **Industries We Hire For** — 8: IT, Life Sciences, Engineering, Professional Services, Government,
   Accounting & Finance, Telecommunications, Sales
5. **Technology Domains** — AI, ML, Big Data, Cloud, Cybersecurity, enterprise platforms
6. **Why Partner With Datagami** — 6 reasons (network, emerging-tech expertise, structured process,
   multi-industry, cultural fit, experienced leadership)
7. **Our Process** — refreshed 4-step RaaS flow (Requirement → Source → Assess → Onboard)
8. **CTA** → Let's Connect

## Data
Page content inline (FinLEARN/EduDron pattern). Refresh the `talentAcquisition` entry in
`lib/data/services.ts` (name → "Recruitment & Staffing", RaaS description, process steps). No DB changes.

## "Done" looks like
Rewritten page renders at `/services/hiring/talent-acquisition` with all sections; nav + footer +
`/services` card show "Recruitment & Staffing"; light & dark mode consistent; dev compiles clean; HTTP 200.

---

# Done — Skill-Based Short-Term Courses (merged, PR #4)

---

# Current Task — Enterprise Software & Digital Solutions page

## Goal
Add a new **services** page for Datagami LLP's custom software / enterprise engineering arm,
sourced from `Software services/Datagami_LLP_Capabilities_Deck_3.pptx`. Must stay uniform with
the rest of the site.

## Decisions (confirmed)
- Placement: a **new "Enterprise Solutions" group** in the Services dropdown, with **one**
  comprehensive page.
- Page title: **"Enterprise Software & Digital Solutions"**. URL: **`/services/software/enterprise-solutions`**.

## Wiring
- New file: `app/services/software/enterprise-solutions/page.tsx`
- Add "Enterprise Solutions" group to `components/layout/navbar.tsx` (dropdown grows 3 → 4 columns;
  widen the panel) and to `lib/data/navigation.ts` (footer).
- Add a discovery card on `/services` (`app/services/page.tsx`).

## Reused components / conventions
`HeroDark` (stats, optional align), `Breadcrumbs`, `SectionHeader`, `StatsBar`, `CTASection`,
`FadeIn`, `StaggerChildren/StaggerItem`, glass cards, brand tokens, Service JSON-LD. No images in
the folder → existing hero image (`hero-team-innovation.png`) + icon cards (no screenshots).

## Page sections (from the capabilities deck)
1. **Hero** — "Enterprise Software & Digital Solutions" + "We architect systems — we don't deploy templates" + stats (5,000+ learners · 5+ years · 4 capability pillars · 2 BFSI marquee clients)
2. **Philosophy** — solution architects, not product resellers (common approach vs Datagami approach)
3. **Four Capability Pillars** — Custom Enterprise Software · Education Technology · Enterprise Infrastructure · AI & Advanced Analytics
4. **Custom Software — Case Studies** — OPSY (HRMS) · RentAxis (contract/asset, Dubai) · Trackie (admission intelligence)
5. **Enterprise Infrastructure** — NOC & SOC services + marquee clients (SBIMF, BDO)
6. **AI & Advanced Analytics** — 6 capabilities
7. **Architecture & Design Principles** — modern stack (microservices, multi-tenant, API-first, cloud-native, CI/CD…) + 5 design principles
8. **Engagement Models** — 5 (Fixed Scope · Dedicated Teams · SaaS Licensing · Managed Services · BOT)
9. **Delivery Lifecycle** — 7-stage process (Discovery → Operate)
10. **Governance, Security & Compliance** — audit-ready, NDA-compliant
11. **Industries Served** — Higher Ed · BFSI · Hospitality/Retail · Institutional · International
12. **Why Datagami** — 6 differentiators + proof points
13. **CTA** — Book a consultation

## "Done" looks like
Page renders at `/services/software/enterprise-solutions` with all sections; linked from the
Services dropdown (desktop + mobile), footer, and `/services`; light & dark mode consistent;
dev compiles clean; HTTP 200.

---

# Done — Replace FinLEARN with AAFM programs (PR 16)

## Goal
FinLEARN is discontinued. Replace it with the AAFM India partnership and its four degree programs.
Readers: universities first, then students. All pages are public. Tech stack stays the same.
Hosting, login and database do not change. No new outside services.

## New pages
| Page | URL |
|---|---|
| AAFM overview + ACFE centre | `/services/education/aafm` |
| B.Tech in AI with Financial Engineering | `/services/education/aafm/btech-ai-financial-engineering` |
| BBA Global Banking & Investment Management | `/services/education/aafm/bba-global-banking-investment-management` |
| Masters in Business & Finance Journalism | `/services/education/aafm/masters-business-finance-journalism` |
| Masters in Wealth Management & Investment Banking with Fintech | `/services/education/aafm/masters-wealth-management-investment-banking` |

### Overview page sections
Hero · About AAFM (deck figures, attributed to AAFM) · Four programs · What ACFE is and why to set one up ·
Certifications and workshops · How a semester runs · Assessment · What a campus needs · Launch steps ·
Hiring network · FAQ · Contact

### Program page sections
Hero and key facts · Overview · Semester journey · Course list by delivery partner · Practical work ·
One internship per degree and capstone · Certifications (where the source has them) ·
Careers · Contact

| Program | Length | Credits | Delivered by | Certifications |
|---|---|---|---|---|
| B.Tech | 4 years, 8 semesters | 160 | University, AAFM India, Datagami–IBM | 4 required NISM exams, 1 recommended |
| BBA | 3 years, 6 semesters | 120 | University, AAFM India/Datagami | CWM, CIOB, 6 NISM exams |
| Journalism | 2 years, 4 semesters | 80 | AAFM India, Amar Ujala, University | 6 NISM exams |
| Wealth | 2 semesters, 18 courses | 60 (900 hours) | AAFM India with a partner university | None listed in source |

## Remove
- The FinLEARN page and its three program pages
- The 14 FinLEARN short courses, its certificates, instructors, student stories and FAQs
- FinLEARN claims: 95% placement, 500+ graduates, 50+ placement partners, ₹3.5L average package
- The 95% placement figure on the home page
- Old recruiter and alumni-employer logo lists, used only on FinLEARN pages
- FinLEARN image files that nothing else uses (`dr-joseph-ponmany.png` stays: the About page uses it)
- FinLEARN from menus, footer, home, services, sitemap, admin program list, gallery caption and seed data

## Redirects (permanent)
| Old | New |
|---|---|
| `/services/education/finlearn` and `/programs/finlearn` | AAFM overview |
| `.../finlearn/business-finance-journalism` | Journalism Masters |
| `.../finlearn/wealth-management-investment-banking` | Wealth Masters |
| `.../finlearn/fintech-investment-banking` | Wealth Masters (closest match) |

## Keep
- About-page timeline and past case study: FinLEARN is part of company history
- TechLEARN's "AI & Financial Engineering" page: a separate specialisation
- Live database records: not touched; any FinLEARN testimonials there need a separate decision
- Clinomic's own 95% placement figure

## Content rules
- Use only facts in the six source files. Add no salary or placement-rate claims.
- Do not publish the deck's fees, revenue sharing or setup-cost slide, or draft notes and change logs.
- Do not name Medicaps University on the Wealth page unless confirmed.
- Hiring network: company names as plain text, no logos. Say "61 companies in AAFM's placement list",
  17 pan-India, 10 regional, 34 local. Correct spelling errors in the source.

## Data
Program content lives in `lib/data/aafm.ts`. One shared page layout draws all four program pages.

## Images
Nine new images in `public/images/aafm/`, shown with `<img>`: five heroes, three cards and one ACFE
centre image. Compress before use. The existing AAFM logo moves into this folder.

## Done means
- Five pages work in light and dark mode, on phone and desktop
- Old URLs redirect; a search finds FinLEARN only in history, redirects and archived docs
- Build passes and the pages are checked in a browser

---

# Current Task — Website revamp: "The Academic Partner" (THEME APPROVED)

## Goal
Give Datagami a personality people remember, without changing what it sells.
Readers: university leaders first, then businesses and students.
Tech stack, hosting, login, URLs and database do not change, except for contact messages (below).

## Owner decisions
- Theme approved. Existing words, facts, links and section order stay unchanged on every page.
- The moving logo carousel stays.
- The Voice, Pages content changes, Degree Explorer and contact-message database are NOT in scope.

## What is wrong now
- Nearly every page has the same dark banner, centred heading and grid of similar cards.
- Banner photos are so faint on the main pages that they look like black boxes.
- Copy is generic ("Transforming Higher Education Through Innovation").
- Content fades in late, so pages can look blank at first.
- The gallery's first items show the Datagami logo instead of photos.
- EduDron, Short-Term Courses and Enterprise pages are about 19,000–21,000 pixels long on a phone.
- The contact page is 14 pixels too wide on a phone.
- The contact form opens the visitor's email app; it does not send a message itself.
- 50 images are over 800 KB (80 MB in total).

## The idea
Datagami should feel like a trusted academic partner: serious, clear and confident. The owner rejected
origami and craft imagery as not serious enough for education. Personality comes from real academic
substance: curricula, semesters, labs, partners and named people.

## Look
- White and soft ivory, charcoal, restrained gold. Keep the current fonts and dark mode.
- Straight edges, fine rules, generous space, clear photographs. No paper props, jokes or tilted notes.
- One signature feature: a Degree Explorer that shows what students learn, semester by semester.
- Motion is small and useful. Content is visible without animation.

## Voice
Confident, plain and specific. Home: "Degrees designed for the working world."
No invented facts, numbers, quotes or founder stories.

## Pages
| Group | Change |
|---|---|
| Home | Degree Explorer, clear paths by visitor type, real proof, shorter page |
| Services | Clear guide by visitor need instead of a card wall |
| About | Real team, plain story, clear timeline |
| Program pages (TechLEARN + 4, IBM ICE, Clinomic, Short-Term, AAFM + 4) | Shared prospectus layout; semester path; collapsed course lists |
| Products (EduDron, Total ERP) | Big product screens, problem → result, jump menu, shorter phone page |
| Hiring (3 pages) and Enterprise | Real process, fewer cards, clear first step |
| Case studies (list + 3) | Challenge → approach → result layout |
| Gallery, Blog and articles | Real photos first, better reading layout |
| Contact | Working form, fixed phone width, what happens next |
| Privacy, Terms | Not included: need text from the owner or their lawyer |

## Contact messages
Save to a new database table and show in admin. Includes spam protection. Needs a database change,
which will be shown for approval before it runs on the live database.

## Images
25 scenes, each with a desktop and a phone version (50 files). Plain `<img>` / `<picture>` only, compressed.
Team, gallery, campus, student-story and client photos must be real, so the owner supplies them.

## Order (one pull request each)
1. Style, menu, footer, home page
2. Services and all program pages
3. Products, hiring and enterprise
4. About, contact, gallery, blog and case studies

## Done means
- Each group checked on phone and desktop, light and dark, with the keyboard and reduced motion
- No sideways scrolling; no hidden content without animation
- URLs, page titles and search data kept or improved; build passes

---

# Current Task: Bring FinLEARN back, alongside AAFM (awaiting approval)

## Why
The CEO wants FinLEARN back on the site. AAFM stays as it is.

## What comes back (restored from before commit f7f50c9, same wording)
- **FinLEARN page** at `/services/education/finlearn`, rebuilt in the approved square-corner theme
  (`HeroShell`, ivory/charcoal/gold). Same sections and text as before: overview, what we offer,
  programs offered, why choose FinLEARN, outcomes, instructors, certifications, success stories,
  where our alumni work (bank logos), FAQs, contact buttons.
- **Links:** menu, footer, Services page card, home page program card, sitemap.
- **Restored files:** certificate images, instructor photos, bank logos, FinLEARN data in `lib/data/programs.ts`.
- **Removed:** the redirects that currently send FinLEARN links to AAFM.
- Long dashes in the old text are replaced, as on the rest of the site.

## The overlap with AAFM (my default, can change)
The old FinLEARN page had 3 degree programs that are now AAFM programs (FinTech & Investment Banking,
Wealth Management & Investment Banking, Business & Finance Journalism). To avoid showing the same
programs twice, the FinLEARN page lists them and links to the AAFM pages. The 3 old FinLEARN program
pages are **not** brought back; their old links keep pointing to AAFM.

## Images (new, made by the user from `output/imagegen/finlearn/prompts.md`)
`public/images/site/finlearn-desktop.jpg`, `finlearn-mobile.jpg`, `public/images/cards/finlearn-card.jpg`. Until they arrive, the page uses the existing AAFM wealth photo.

## Not in scope
Changing FinLEARN's wording or numbers, changing AAFM pages, publishing to the live site.

## Done means
FinLEARN page and links work on the square-corner preview, the build passes, nothing about AAFM changed,
and the user approves before anything goes live.


## Programme correction confirmed 4 December 2026
- Dhaval confirmed one internship per degree programme. This overrides the older curriculum PDFs' two/three internship schedules and internship-specific credit/hour breakdowns.
- B.Tech, BBA and Wealth Management Masters partner logos: AAFM India, IBM, Datagami.
- Business & Finance Journalism partner logos: AAFM India, Datagami, Amar Ujala.
- Do not restore the older internship counts from the source PDFs. Revised internship duration, semester and credits have not been confirmed.

---

# Current Task: Cisco Networking Academy page (approved 8 December 2026)

## Goal
Add a new program page for Datagami's Cisco Networking Academy partnership, using the approved
website copy and design preview. Readers: university VCs, chancellors and trustees first, then students.
All public. Tech stack, hosting, login and database do not change. No new outside services.

## Location and links
- **New file:** `app/services/education/cisco-networking-academy/page.tsx` → `/services/education/cisco-networking-academy`
- **Links added:** Services menu (Programs, after IBM ICE) in `components/layout/navbar.tsx`; footer and nav data in
  `components/layout/footer.tsx` and `lib/data/navigation.ts`; `app/sitemap.ts`. A home page and `/services` card only if approved.

## Look
Same layout and parts as the IBM ICE page (`HeroDark`, `Breadcrumbs`, `SectionHeader`, `FAQSection`, `CTASection`,
`FadeIn`, `StaggerChildren`), current theme, light and dark mode, phone and desktop.

## Page sections (from the copy doc)
1. Hero: "Cisco Networking Academy" + tagline + Partner With Us; stats 28M+ learners worldwide · 7 tracks · 33 certification-aligned courses · 30+ partner universities
2. Degrees alone don't make graduates job-ready (3 cards)
3. What sets it apart (3 cards)
4. Specialisation tracks (7 tracks with key courses and roles)
5. Integrated into your degree programmes: degree chips, one Cisco course per semester (B.Tech Sem 1–8, 3-year degree Sem 1–6), example pathway
6. What the programme includes: D2S delivery by certified Datagami experts, ITC/ASC set-up, labs, guest lectures, projects, bootcamps, hackathons, self-paced company prep, EduDron reporting
7. Globally recognised Cisco credentials + outcomes for students and for the university
8. FAQs (6)
9. CTA: Bring Cisco Networking Academy to your institution → Contact

## Images
Cisco Networking Academy Partner badge and 3 photos from the pitch deck, compressed, in `public/images/cisco-networking-academy/`.

## Content rules
No fees, prices or "free". No partner university names. University faculty are not certified by Datagami.
Do not mention 54% or 69 of 128.5 credits.

## Open questions for the owner
- Stats: site says 30+ universities / 10K+ students; the university proposal says 29+ / 3,000+.
- The example 8-semester pathway is illustrative; replace with a real mapping or remove.

## Done means
Page works at the new URL in light and dark mode on phone and desktop, linked from the menu, footer and sitemap;
build passes; pushed on branch `cisco-networking-academy-page` as a pull request, not merged to `main` or published live.
