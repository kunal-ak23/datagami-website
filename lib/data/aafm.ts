// AAFM India partnership: overview content and the four degree programs.
// Facts come from the AAFM/ACFE deck, the four curriculum PDFs and the placement list.

import type { FAQ } from './programs'

const BASE = '/services/education/aafm'

const IMG = '/images/aafm'
const SITE = '/images/site'

export interface AafmProgram {
  slug: string
  href: string
  shortName: string
  name: string
  level: string
  duration: string
  metaTitle: string
  metaDescription: string
  credits: number
  faqs: FAQ[]
  summary: string
  heroImage: string
  cardImage: string
  stats: { value: string; label: string }[]
  overview: string
  delivery: { name: string; detail: string }[]
  semesters: { label: string; title: string }[]
  courseGroups: { title: string; courses: string[] }[]
  practical: { title: string; items: string[] }
  experience?: { title: string; detail: string }[]
  certifications?: { name: string; detail: string }[]
  certificationNote?: string
  careers: string[]
}

export const aafmPrograms: AafmProgram[] = [
  {
    slug: 'btech-ai-financial-engineering',
    href: `${BASE}/btech-ai-financial-engineering`,
    shortName: 'B.Tech AI with Financial Engineering',
    name: 'B.Tech in Artificial Intelligence with Financial Engineering',
    level: 'Undergraduate',
    duration: '4 years',
    metaTitle: 'B.Tech AI with Financial Engineering | AAFM',
    metaDescription:
      'A 4-year, 160-credit B.Tech in AI with Financial Engineering for universities, with AAFM India, IBM AI courses, NISM exams and three internships.',
    credits: 160,
    faqs: [
      {
        question: 'How long is the B.Tech in AI with Financial Engineering?',
        answer: 'It runs for 4 years, with 8 semesters and 160 credits, including 20 internship credits.',
      },
      {
        question: 'Which certifications are required?',
        answer: 'Students must pass four NISM exams before the degree is conferred: Series V-A, XV, IX and XXI-A.',
      },
      {
        question: 'Who delivers the program?',
        answer: 'The university, AAFM India and Datagami–IBM deliver the courses together.',
      },
    ],
    summary:
      'A job-focused B.Tech that joins AI engineering with finance. Delivered by the university, AAFM India and Datagami (IBM).',
    heroImage: `${SITE}/aafm-btech-desktop.jpg`,
    cardImage: `${SITE}/aafm-btech-mobile.jpg`,
    stats: [
      { value: '4', label: 'Years' },
      { value: '160', label: 'Credits' },
      { value: '3', label: 'Internships' },
      { value: '900', label: 'Internship hours (approx.)' },
    ],
    overview:
      'Students learn to build, price, secure and explain financial systems. Each semester ends with a portfolio piece or a certification, so they graduate with work they can show employers.',
    delivery: [
      { name: 'University', detail: '49 credits: engineering and computing core' },
      { name: 'AAFM India', detail: '67 credits: finance and applied AI, including a capstone' },
      { name: 'Datagami–IBM', detail: '24 credits: AI track, including a capstone' },
      { name: 'Internships', detail: '20 credits across three internships' },
    ],
    semesters: [
      { label: 'Semester 1', title: 'Engineering Foundations for Finance and the FinTech Landscape' },
      { label: 'Semester 2', title: 'Quantitative Foundations, Ledgers and FinTech Hardware' },
      { label: 'Semester 3', title: 'Financial Data Systems, Machine Learning and Market Infrastructure' },
      { label: 'Semester 4', title: 'Financial Data Engineering, Deep Learning and Valuation Engineering' },
      { label: 'Semester 5', title: 'Payments Architecture, Cloud, Forecasting and Derivatives Engines' },
      { label: 'Semester 6', title: 'Computational Derivatives, WealthTech, RiskTech AI and LLMs' },
      { label: 'Semester 7', title: 'Risk Engineering, Algorithmic Trading Systems, RegTech and AI Capstone' },
      { label: 'Semester 8', title: 'Industry Internship and FinTech Engineering Capstone' },
    ],
    courseGroups: [
      {
        title: 'Datagami–IBM AI track',
        courses: [
          'Python Programming',
          'Machine Learning Engineering',
          'Deep Learning',
          'Natural Language Processing',
          'Applied Large Language Model Development & Deployment',
          'Capstone Project — AI',
        ],
      },
      {
        title: 'AAFM India finance track',
        courses: [
          'Financial Markets, Money & the FinTech Landscape',
          'Accounting Systems & Ledger Engineering',
          'Securities Market Infrastructure & Trading Systems',
          'Financial Statement Analytics & Research Automation',
          'FinTech Business Analytics & Decision Dashboards',
          'Valuation, Financial Modelling & Model Engineering',
          'Macroeconomics, Interest Rates & Fixed-Income Systems',
          'Financial Time Series, Econometrics & Forecasting Systems',
          'Derivatives I: Contracts, Market Mechanics & Pricing Engines',
          'Payments Architecture, Digital Banking & India Stack',
          'Derivatives II: Computational Pricing, Greeks & Volatility Engineering',
          'Portfolio Engineering, WealthTech & Robo-Advisory',
          'RiskTech AI: Credit Scoring, Fraud & Financial-Crime Analytics',
          'Professional Elective (one of nine)',
          'Risk Engineering: Market, Credit & Liquidity Risk Systems',
          'Algorithmic Trading Systems & Reinforcement Learning',
          'RegTech, SupTech & Responsible AI',
          'Capstone — FinTech Product or Financial Engineering System',
        ],
      },
      {
        title: 'University engineering core',
        courses: [
          'Engineering Mathematics I & II for Finance',
          'Applied Physics and Applied Chemistry',
          'Engineering Graphics & Design for Financial Systems',
          'Design Thinking & FinTech Innovation',
          'Electronic Circuits & Digital Systems for FinTech Hardware',
          'Probability, Statistics & Financial Data Analysis',
          'Professional Communication for Finance & Technology',
          'Data Structures & Algorithms for Financial Systems',
          'Financial Database Systems & SQL',
          'Financial Data Engineering & Big Data',
          'Cloud, DevOps & MLOps for Financial Services',
          'Cybersecurity, Cryptography & Data Protection in FinTech',
        ],
      },
    ],
    practical: {
      title: 'What students build',
      items: [
        'A double-entry ledger in Python and SQL',
        'An order-matching engine and NAV calculator',
        'A stock screener and red-flag engine',
        'Three AI mini projects on machine learning, deep learning and language',
        'An AI capstone that solves a finance problem',
        'A FinTech product or system for an industry host',
      ],
    },
    experience: [
      { title: 'Internship I', detail: 'About 135 hours (4 weeks) after Semester 4 · 3 credits' },
      { title: 'Internship II', detail: 'About 225 hours (6–8 weeks) after Semester 6 · 5 credits' },
      { title: 'Industry internship', detail: 'About 540 hours (14–16 weeks) in Semester 8 · 12 credits' },
    ],
    certifications: [
      { name: 'NISM Series V-A: Mutual Fund Distributors', detail: 'Compulsory · before Semester 5' },
      { name: 'NISM Series XV: Research Analyst', detail: 'Compulsory · before Semester 6' },
      { name: 'NISM Series IX: Merchant Banking', detail: 'Compulsory · before Semester 7' },
      { name: 'NISM Series XXI-A: PMS Distributors', detail: 'Compulsory · before Semester 8' },
      { name: 'NISM Series VIII: Equity Derivatives', detail: 'Recommended · Semesters 5–6' },
    ],
    certificationNote: 'Students must submit the four compulsory NISM certificates before the degree is conferred.',
    careers: [
      'Equity Research / Investment Analyst',
      'Investment Banking Analyst',
      'Credit / Risk Analyst',
      'Derivatives / Quant Analyst',
      'Data Analyst / Data Engineer (BFSI)',
      'ML / GenAI Engineer (BFSI)',
      'Wealth / Portfolio Analyst',
      'Algo Trading / Quant Developer',
      'Payments / FinTech Engineer',
      'RiskTech / Credit & Fraud AI Engineer',
      'WealthTech Engineer',
      'Market-Infrastructure Technologist',
      'Blockchain / Tokenisation Engineer',
      'FinTech Product Analyst',
      'RegTech / Compliance Technologist',
    ],
  },
  {
    slug: 'bba-global-banking-investment-management',
    href: `${BASE}/bba-global-banking-investment-management`,
    shortName: 'BBA Global Banking & Investment Management',
    name: 'BBA in Global Banking & Investment Management',
    level: 'Undergraduate',
    duration: '3 years',
    metaTitle: 'BBA in Global Banking & Investment | AAFM',
    metaDescription:
      'A 3-year, 120-credit BBA in Global Banking and Investment Management for universities, with CWM, CIOB, six NISM certifications and two internships.',
    credits: 120,
    faqs: [
      {
        question: 'How long is the BBA in Global Banking & Investment Management?',
        answer: 'It runs for 3 years, with 6 semesters and 120 credits, including 12 internship credits.',
      },
      {
        question: 'Which certifications are built in?',
        answer: 'The program integrates CWM®, CIOB and six NISM certifications: Series XII, VIII, V-A, XXI-A, XV and I.',
      },
      {
        question: 'How many internships are there?',
        answer: 'There are two: a summer internship after Semester 4 and an industry internship in Semester 6.',
      },
    ],
    summary:
      'A job-focused BBA that joins management with banking, investment and wealth, with industry certifications built in.',
    heroImage: `${SITE}/aafm-bba-desktop.jpg`,
    cardImage: `${SITE}/aafm-bba-mobile.jpg`,
    stats: [
      { value: '3', label: 'Years' },
      { value: '120', label: 'Credits' },
      { value: '6', label: 'NISM certifications' },
      { value: '2', label: 'Internships' },
    ],
    overview:
      'Students prepare for retail, corporate and private banking, fund operations, wealth advice and FinTech. They also build a base for an MBA, M.Com or MSc in Finance.',
    delivery: [
      { name: 'AAFM India / Datagami', detail: '77 credits: banking, investment and wealth, including a capstone' },
      { name: 'University', detail: '31 credits: management core' },
      { name: 'Internships', detail: '12 credits across two internships' },
    ],
    semesters: [
      { label: 'Semester 1', title: 'Global Financial Systems and Market Orientation' },
      { label: 'Semester 2', title: 'Global Banking, Products and Wealth Decisions' },
      { label: 'Semester 3', title: 'Global Markets, Payments and Banking Operations' },
      { label: 'Semester 4', title: 'Global Portfolios, Compliance and Wealth Structures' },
      { label: 'Semester 5', title: 'Global Banking, Foreign Exchange and Investment Strategy' },
      { label: 'Semester 6', title: 'Global Industry Immersion and Career Transition' },
    ],
    courseGroups: [
      {
        title: 'AAFM India: Years 1 and 2',
        courses: [
          'Global & Indian Financial Systems',
          'Global Economy & Capital Markets',
          'Accounting for Global Banking & Finance',
          'Excel & PowerPoint for Global Finance',
          'Personal Finance, Wealth Basics & Direct Taxation',
          'Global & Domestic Financial Products',
          'Global Banking Systems & Retail Banking',
          'Risk & Insurance Planning',
          'Spreadsheet-Based Financial Analysis',
          'Equity & Derivatives Markets: Trading and Trade Operations',
          'Corporate Banking, Trade Finance & Global Banking Operations',
          'Global Payment Systems & SWIFT',
          'Investment Management Fundamentals (Global Perspective)',
          'Client Advisory, Sales & Global Client Servicing',
          'Portfolio & Global Asset Allocation Strategies',
          'Taxation, NRI Tax & Financial Planning',
          'KYC, AML & Global Compliance',
          'Alternative Investments, PMS & Global Fund Structures',
          'Global Private Banking, Relationship & Estate Planning',
        ],
      },
      {
        title: 'AAFM India: Year 3',
        courses: [
          'Equity Research, Investment Strategy & Fund Management',
          'Global Investment Banking & Capital Markets',
          'NRI Banking, Foreign Exchange & International Finance',
          'Global FinTech, RegTech & AI in Banking',
          'Investment Banking Operations & Global Market Control Systems',
          'Career Readiness: Interview Preparation, Professional Branding & Viva',
          'Capstone Project',
        ],
      },
      {
        title: 'University management core',
        courses: [
          'Quantitative Methods for Finance',
          'Business Communication for Global Finance',
          'Environmental Studies & Global Sustainable Finance',
          'Principles & Practices of Management',
          'Business Economics',
          'Financial Management',
          'Indian Knowledge System & Constitution',
          'Business Law, Banking Regulation & FEMA',
          'Business Research Methods',
          'Marketing of Financial Services',
          'Corporate Governance, Ethics & Global Risk Management',
        ],
      },
    ],
    practical: {
      title: 'What students build',
      items: [
        'A financial analysis workbook',
        'A personal finance and investment plan',
        'A global banking operations case file',
        'A trade lifecycle and macro linkage document',
        'A model global investment portfolio',
        'An advisory and compliance file',
      ],
    },
    experience: [
      { title: 'Summer internship', detail: 'At least 120 hours (6–8 weeks) after Semester 4 · 4 credits' },
      { title: 'Industry internship', detail: 'At least 240 hours (10–12 weeks) in Semester 6 · 8 credits' },
      { title: 'Capstone project', detail: '120 hours in Semester 6 · 4 credits' },
    ],
    certifications: [
      { name: 'Chartered Wealth Manager® (CWM®), AAFM® USA', detail: 'Integrated · Year 3' },
      { name: 'Chartered Investment & Operations Banking (CIOB)', detail: 'Integrated · Year 3' },
      { name: 'NISM Series XII: Securities Markets Foundation', detail: 'Semester 1' },
      { name: 'NISM Series VIII: Equity Derivatives', detail: 'Semester 3' },
      { name: 'NISM Series V-A: Mutual Fund Distributors', detail: 'Semester 4' },
      { name: 'NISM Series XXI-A: PMS Distributors', detail: 'Semester 4' },
      { name: 'NISM Series XV: Research Analyst', detail: 'Semester 5' },
      { name: 'NISM Series I: Currency Derivatives', detail: 'Semester 5' },
    ],
    careers: [
      'Wealth Analyst',
      'Private Banking Associate',
      'Relationship Manager',
      'Portfolio Support / Fund Operations Analyst',
      'Investment Banking Operations Analyst',
      'KYC / AML Analyst',
      'NRI Relationship Manager',
      'Trade Finance Executive',
      'Forex / Treasury Operations Executive',
      'Cross-border Payments Analyst',
      'Equity Research Associate',
      'Dealer / Broking Executive',
      'GCC Operations Analyst',
    ],
  },
  {
    slug: 'masters-business-finance-journalism',
    href: `${BASE}/masters-business-finance-journalism`,
    shortName: 'Masters in Business & Finance Journalism',
    name: 'Masters in Business & Finance Journalism',
    level: 'Postgraduate',
    duration: '2 years',
    metaTitle: 'Business & Finance Journalism Masters | AAFM',
    metaDescription:
      'A 2-year, 80-credit Masters in Business and Finance Journalism for universities, with AAFM India, Amar Ujala, newsroom practice and NISM exams.',
    credits: 80,
    faqs: [
      {
        question: 'How long is the Masters in Business & Finance Journalism?',
        answer: 'It runs for 2 years, with 4 semesters, 80 credits and 1,740 hours.',
      },
      {
        question: 'Who delivers the program?',
        answer: 'AAFM India, Amar Ujala and the university deliver the courses.',
      },
      {
        question: 'What practical work do students do?',
        answer: 'Students take part in newsroom simulations and investigations, complete two internships, and produce a capstone story and dissertation.',
      },
    ],
    summary:
      'A practice-led Masters for newsroom-ready business journalists. Delivered by AAFM India, Amar Ujala and the university.',
    heroImage: `${SITE}/aafm-journalism-desktop.jpg`,
    cardImage: `${SITE}/aafm-journalism-mobile.jpg`,
    stats: [
      { value: '2', label: 'Years' },
      { value: '80', label: 'Credits' },
      { value: '1,740', label: 'Hours' },
      { value: '6', label: 'NISM certifications' },
    ],
    overview:
      'Students learn reporting, editing and storytelling alongside markets, economics and regulation. The aim is accurate, responsible reporting on companies, policy and personal finance.',
    delivery: [
      { name: 'AAFM India', detail: '18 credits: markets, economics, accounts and regulation' },
      { name: 'Amar Ujala', detail: '19 credits: reporting, data, video and Hindi journalism' },
      { name: 'AAFM + Amar Ujala', detail: '18 credits: taught jointly, including the capstone' },
      { name: 'University', detail: '13 credits: law, research, AI and dissertation' },
      { name: 'Internships', detail: '12 credits across two internships' },
    ],
    semesters: [
      { label: 'Semester 1', title: 'Journalism Craft and Financial Literacy' },
      { label: 'Semester 2', title: 'Advanced Market Reporting, Data and Multimedia' },
      { label: 'Semester 3', title: 'Specialisation, Investigation, Global Markets and Bharat Audiences' },
      { label: 'Semester 4', title: 'Industry Immersion, Dissertation and Capstone' },
    ],
    courseGroups: [
      {
        title: 'AAFM India',
        courses: [
          'Financial Markets, Instruments & Institutions for Journalists',
          'Applied Economics & Public Policy for Business Reporting',
          'Corporate Financial Statements, Earnings & Valuation for Journalists',
          'Capital Markets, IPOs, M&A & Corporate Governance Reporting',
          'Global Markets & International Economy Reporting',
          'Banking, FinTech & Financial Regulation Beat',
        ],
      },
      {
        title: 'Amar Ujala',
        courses: [
          'News Reporting, Writing & Editing (Business Focus)',
          'Newsroom Lab I — Reporting & Editorial Discipline',
          'Corporate, Sector & Economy Beats',
          'Data Journalism & Financial Storytelling',
          'Digital Media, Video & Broadcast Journalism',
          'Newsroom Lab II — Investigations & Long-form Reporting',
          'Hindi & Regional-Language Business Journalism',
        ],
      },
      {
        title: 'AAFM + Amar Ujala',
        courses: [
          'Foundations of Business & Finance Journalism',
          'Advanced Financial, Market & Derivatives Reporting',
          'Wealth, Personal Finance & Investor Journalism',
          'Professional Elective (one of seven)',
          'Capstone Story — Investigative or Analytical',
          'Editorial Defence, Portfolio & Viva Voce',
        ],
      },
      {
        title: 'University',
        courses: [
          'Media Law, Ethics & Regulatory Frameworks',
          'Research Methods for Financial Journalism',
          'AI, Verification & Misinformation in Financial Media',
          'Dissertation',
        ],
      },
    ],
    practical: {
      title: 'Newsroom practice',
      items: [
        'Results-day and Budget-day newsroom simulations',
        'IPO listing-day live coverage',
        'A data story from public datasets',
        'A finance video explainer and podcast episode',
        'A semester-long investigation with legal checks',
        'A fact-check desk for viral financial claims',
      ],
    },
    experience: [
      { title: 'Summer newsroom internship', detail: 'At least 120 hours (6–8 weeks) after Semester 2 · 4 credits' },
      { title: 'Industry internship', detail: 'At least 240 hours (10–12 weeks) in Semester 4 · 8 credits' },
      { title: 'Capstone story', detail: '120 hours in Semester 4 · 4 credits' },
      { title: 'Dissertation', detail: '180 hours, submitted in Semester 4 · 6 credits' },
    ],
    certifications: [
      { name: 'NISM Series XII: Securities Markets Foundation', detail: 'End of Semester 1' },
      { name: 'NISM Series XV: Research Analyst', detail: 'End of Semester 1 / early Semester 2' },
      { name: 'NISM Series IX: Merchant Banking', detail: 'End of Semester 2' },
      { name: 'NISM Series VIII: Equity Derivatives', detail: 'End of Semester 2' },
      { name: 'NISM Series V-A: Mutual Fund Distributors', detail: 'End of Semester 3' },
      { name: 'NISM Series X-A: Investment Adviser (Level 1)', detail: 'End of Semester 3' },
    ],
    certificationNote:
      'Holding NISM certificates does not make a journalist a registered research analyst or adviser.',
    careers: [
      'Business Journalist',
      'Markets Correspondent',
      'Economy & Policy Journalist',
      'Data Journalism Analyst',
      'Corporate & Governance Reporter',
      'Research & Editorial',
      'Financial Content Strategist',
      'Investor Education Journalist',
      'Banking & FinTech Reporter',
      'Derivatives & Markets Reporter',
      'Capital Markets / IPO Reporter',
    ],
  },
  {
    slug: 'masters-wealth-management-investment-banking',
    href: `${BASE}/masters-wealth-management-investment-banking`,
    shortName: 'Masters in Wealth Management & Investment Banking',
    name: 'Masters in Wealth Management & Investment Banking with Fintech',
    level: 'Postgraduate',
    duration: '2 semesters',
    metaTitle: 'Wealth & Investment Banking Masters | AAFM',
    metaDescription:
      'A 2-semester, 60-credit Masters in Wealth Management and Investment Banking with Fintech for universities, with 18 courses and 321 applied hours.',
    credits: 60,
    faqs: [
      {
        question: 'How long is the Wealth Management & Investment Banking program?',
        answer: 'It runs for 2 semesters, with 18 courses, 60 credits and 900 hours.',
      },
      {
        question: 'How much of the program is practical?',
        answer: 'It has 321 hours of applied work and 579 hours of theory. Every course includes a practical task.',
      },
      {
        question: 'Which careers does it prepare students for?',
        answer: 'Target roles include investment banking analyst, equity research associate, wealth manager and credit analyst.',
      },
    ],
    summary:
      'An applied program for careers in investment banking, equity research, wealth, alternatives, credit and FinTech.',
    heroImage: `${SITE}/aafm-wealth-desktop.jpg`,
    cardImage: `${SITE}/aafm-wealth-mobile.jpg`,
    stats: [
      { value: '2', label: 'Semesters' },
      { value: '18', label: 'Courses' },
      { value: '60', label: 'Credits' },
      { value: '900', label: 'Hours' },
    ],
    overview:
      'Every course includes a project, lab, simulation or industry task. Students finish with a portfolio of professional work.',
    delivery: [
      { name: 'AAFM India', detail: '18 courses, delivered with a partner university' },
      { name: 'Theory', detail: '579 hours' },
      { name: 'Applied work', detail: '321 hours' },
    ],
    semesters: [
      { label: 'Semester 1', title: 'Financial Ecosystem, Analytics and Advisory & Capital-Markets Foundations · 34 credits' },
      { label: 'Semester 2', title: 'Advanced Investment Banking, Research, Alternatives and Advisory Practice · 26 credits' },
    ],
    courseGroups: [
      {
        title: 'Semester 1',
        courses: [
          'Introduction to FinTech and Financial Services Ecosystem',
          'Python for Financial Analytics and Automation Lab',
          'Business Analytics and Data Visualization for Decision-Making',
          'Wealth Advisory and Investment Banking Frameworks',
          'Capital Markets, Securities Regulation and Market Transactions',
          'Investment Products, Deal Mandates and Suitability Frameworks',
          'Risk, Taxation and Transaction Structuring',
          'Insurance, Estate and Succession Planning for Business and HNI Families',
          'Investment Banking Foundations & Capital Market Structure',
          'Financial Modelling and Valuation Lab',
        ],
      },
      {
        title: 'Semester 2',
        courses: [
          'Blockchain Strategy, Crypto Assets and Global Securities Operations',
          'Equity Research, Valuation & Coverage Analysis',
          'Alternative Investments, AIFs, SIFs & Private Capital Structures',
          'Credit Analysis, Behavioural Finance & Risk Decisioning',
          'Portfolio Construction, Performance Analytics & WealthTech Applications',
          'Corporate Finance, M&A & Capital Market Transactions (ECM/DCM)',
          'Investment Banking & Wealth Advisory Practice Management',
          'Client Communication, Deal Presentation & Ethics Lab',
        ],
      },
    ],
    practical: {
      title: 'Projects and simulations',
      items: [
        'A Python-based finance automation tool',
        'A dashboard for a business problem',
        'A company valuation model',
        'A mock investment committee presentation',
        'A live deal-room simulation',
        'Role-plays of high-net-worth client meetings',
      ],
    },
    careers: [
      'Investment Banking Analyst (ECM / DCM / M&A)',
      'Equity Research Associate',
      'Wealth Manager / Private Banking Associate',
      'Alternatives / AIF & PMS Product Specialist',
      'Credit Analyst',
      'FinTech / WealthTech Analyst',
      'Digital Assets & Tokenization Analyst',
      'Capital Markets Compliance / Transaction Advisory',
    ],
  },
]

export function getAafmProgram(slug: string) {
  return aafmPrograms.find((p) => p.slug === slug)
}

export const aafm = {
  name: 'AAFM Programs',
  href: BASE,
  tagline: 'Finance degrees with AAFM India',
  metaDescription:
    'Bring finance degrees to your university with AAFM India: B.Tech, BBA and Masters programs, NISM exams, and an ACFE centre on campus.',
  description:
    'Four finance degree programs with AAFM India, plus a Centre for Financial Excellence (ACFE®) on your campus.',
  heroImage: `${SITE}/aafm-desktop.jpg`,
  cardImage: `${IMG}/card-aafm.jpg`,
  centreImage: `${IMG}/acfe-centre.jpg`,
  logo: '/images/aafm/aafm-logo.jpg',
  stats: [
    { value: '3,00,000+', label: 'AAFM certificants globally' },
    { value: '151+', label: 'Countries with AAFM presence' },
    { value: '800', label: 'AAFM university collaborations' },
    { value: '50,000+', label: 'Professionals trained by AAFM' },
  ],
  about:
    'The American Academy of Financial Management (AAFM) was founded in 1996. AAFM describes itself as an ISO-certified standards board with offices in 17 countries. AAFM India offers global and domestic certifications, events, memberships and joint certifications.',
  acfeReasons: [
    { title: 'A finance hub on campus', detail: 'A shared centre for finance learning and excellence.' },
    { title: 'Global certifications', detail: 'Recognised finance programs and industry-ready skills.' },
    { title: 'Better job readiness', detail: 'Internships, projects, exposure and placement support.' },
    { title: 'Innovation and research', detail: 'Work in BFSI, FinTech and wealth management.' },
    { title: 'CSR initiative', detail: 'Industry-aligned finance education for students through CSR.' },
  ],
  certificationGroups: [
    {
      title: 'Global certifications',
      items: [
        'Chartered Wealth Manager®',
        'Chartered Family Office Manager®',
        'Chartered Economist®',
        'Chartered Portfolio Manager®',
        'Accredited Financial Analyst®',
        'Master Project Management®',
        'Chartered Investment Banking Operations Manager®',
      ],
    },
    {
      title: 'Domestic and regulatory',
      items: [
        'Chartered Personal Financial Specialist® (CPFS®)',
        'Mutual Fund Distribution: NISM V-A',
        'Research Analyst: NISM XV',
        'PMS: NISM XXI-A',
        'AIF: NISM XIX-A & B',
        'SIF: NISM XIII',
      ],
    },
    {
      title: 'Workshops and bootcamps',
      items: ['AI & FinTech programs', 'Understanding GIFT City', 'Capital markets', 'Equity derivatives', 'Goal planning'],
    },
    {
      title: 'Placement and internships',
      items: [
        'Dedicated placement cell support',
        'Internship programs',
        'Placement readiness training',
        'AAFM career network access',
        'Research and competitions',
      ],
    },
  ],
  phases: [
    { title: 'Concept building', detail: 'Lectures and guided tutorials.' },
    { title: 'Applied practice', detail: 'Tools, templates, case studies and exercises.' },
    { title: 'Simulation and industry', detail: 'Simulations and real finance situations.' },
    { title: 'Output and review', detail: 'Reports, portfolios and presentations, with feedback.' },
  ],
  assessment: [
    'Written examinations',
    'Practical assignments and labs',
    'Case analysis and presentations',
    'Internship and capstone assessment',
    'Viva voce and professional review',
  ],
  campusNeeds: [
    'An 800–1200 sq. ft. classroom and lab',
    'Seating for 40–60 students',
    'Projector or LED screen, Wi-Fi and internet',
    'A counselling zone',
    'A resource centre with study materials and databases',
    'ACFE® and co-branded signage',
  ],
  launchSteps: [
    { title: 'MoU and branding', detail: 'Agreements, branding plan and course approvals.' },
    { title: 'Rollout and training', detail: 'Curriculum launch and faculty training.' },
    { title: 'Student onboarding', detail: 'Admissions, AI lab setup and first classes.' },
    { title: 'Industry engagement', detail: 'Internships, placement drives and industry links.' },
  ],
  faqs: [
    {
      question: 'Which degree programs are available?',
      answer:
        'There are four: B.Tech in AI with Financial Engineering, BBA in Global Banking & Investment Management, Masters in Business & Finance Journalism, and Masters in Wealth Management & Investment Banking with Fintech.',
    },
    {
      question: 'What is ACFE®?',
      answer: 'ACFE® is the AAFM Centre for Financial Excellence: AAFM India’s specialised knowledge and training hub for BFSI skills, set up at your institution.',
    },
    {
      question: 'Do the programs include certifications?',
      answer: 'The B.Tech, BBA and Journalism programs include NISM certifications. The BBA also integrates CWM® and CIOB. Each program page has the details.',
    },
    {
      question: 'What support does AAFM India give a campus?',
      answer: 'Support includes training for trainers, certification material, LMS access, guest lectures and industry connections.',
    },
    {
      question: 'How can our university start?',
      answer: 'Contact Datagami. The launch begins with an MoU, a branding plan and course approvals.',
    },
  ] satisfies FAQ[],
}

// AAFM placement list: names only. Spelling corrected where the source had typing errors.
export const aafmHiringNetwork = [
  {
    title: 'Pan-India',
    companies: [
      'Aditya Birla Sun Life AMC', 'Alankit', 'Axis Bank', 'Bajaj Capital Ltd.', 'BFSI Sector Skill Council of India',
      'Funds India', 'HDFC Asset Management Co. Ltd.', 'HDFC Securities', 'HSBC India', 'Motilal Oswal AMC',
      'Motilal Oswal Financial Services Ltd.', 'Nirmal Bang', 'Religare Broking Ltd.', 'Saraswat Co-operative Bank',
      'SBI Pension Funds Ltd.', 'Spellcaster Financial Services', 'WealthTrust Capital Services',
    ],
  },
  {
    title: 'Regional',
    companies: [
      'Accord Fintech Pvt. Ltd.', 'ATS Share Brokers Pvt. Ltd.', 'Evalueserve Pvt. Ltd.', 'Finowise Freedom LifeX Group',
      'I Arista Artha Pvt. Ltd.', 'Ladderup Asset Managers Pvt. Ltd.', 'Maxiom Wealth', 'Mfins Pvt. Ltd.',
      'Prudent Wealth', 'The Sanmar Group',
    ],
  },
  {
    title: 'Local',
    companies: [
      'Abhishek Bansal Distribution Pvt. Ltd.', 'Addwell Wealth', 'Aksha Moneyworks4u Pvt. Ltd.', 'Birjuacharya CFP CWM',
      'Calibre Investments', 'Capricorne Mindframe', 'Derivative Global Financial Services',
      'Dhulji Financial Services IMF Pvt. Ltd.', 'Dilzer Consultants Pvt. Ltd.', 'FA Finvest Services Pvt. Ltd.',
      'Financial Friend', 'FinAtoZ', 'IFANOW', 'Innovate Financial Services', 'Krown Kumarappa', 'Lakhani Investments',
      'Let Money Work', 'Linac Financial Services', 'MidasX | Vijya Fintech', 'Paisa Invest', 'PlusCash',
      'Proventos Wealth Pvt. Ltd.', 'Provitt Consultants', 'Saksham Wealth Pvt. Ltd.', 'Satco Wealth Pvt. Ltd.',
      'Simply Wealth Financial Services Pvt. Ltd.', 'Sinhasi Consultants Pvt. Ltd.', 'The Pro Wealth',
      'Valency Networks Pvt. Ltd.', 'V-Financial Services', 'Vinca Wealth', 'WealthDirect Portfolio Pvt. Ltd.',
      'Western Prime', 'Woodpecker Wealth',
    ],
  },
]
