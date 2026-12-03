// ---------------------------------------------------------------------------
// Programs – static content data
// ---------------------------------------------------------------------------

export interface ProgramTrack {
  name: string
  level?: string
  description: string
  duration?: string
  modules?: number
  href?: string
  accentColor?: string
  skills?: string[]
}

export interface FAQ {
  question: string
  answer: string
}

export interface ProgramStats {
  [key: string]: string
}

export interface TrackCategory {
  name: string
  trackCount: number | string
  tracks: string[]
  cardImage?: string
}

// ---------------------------------------------------------------------------
// TechLEARN
// ---------------------------------------------------------------------------

export interface TechLEARNProgram {
  name: string
  tagline: string
  href: string
  cardImage?: string
  tracks: ProgramTrack[]
  faqs: FAQ[]
}

export const techlearn: TechLEARNProgram = {
  name: 'TechLEARN',
  tagline: 'Technology Training Programs',
  href: '/services/education/techlearn',
  cardImage: '/images/cards/techlearn-card.png',
  tracks: [
    {
      name: 'Cloud Computing with AI',
      duration: '11 months',
      modules: 14,
      href: '/services/education/techlearn/cloud-computing',
      accentColor: 'cloud',
      skills: ['AWS', 'Azure', 'GCP', 'CCNA', 'MCSA', 'RedHat SA1'],
      description:
        'Master cloud platforms and AI-driven infrastructure management across AWS, Azure and Google Cloud.',
    },
  ],
  faqs: [
    {
      question: 'Do I need prior programming experience to join TechLEARN?',
      answer:
        'Not necessarily. Each specialisation starts with foundational modules — Linux, programming and networking basics — that bring all students up to speed before the advanced cloud, security, AI and data topics.',
    },
    {
      question: 'Are TechLEARN certifications industry-recognized?',
      answer:
        'Yes. TechLEARN programs prepare you for globally recognized vendor certifications such as AWS, Azure, RedHat and Cisco credentials alongside the Datagami program certificate.',
    },
    {
      question: 'What career support does TechLEARN offer?',
      answer:
        'Every TechLEARN student receives resume building workshops, mock interviews, and access to our hiring partner network. Internship opportunities are integrated into longer programs.',
    },
    {
      question: 'Can these specialisations be integrated into any degree?',
      answer:
        'Yes. Each TechLEARN specialisation is designed to be embedded into any IT-related degree — BSc, BCA, B.Tech, MCA or similar — as an integrated, credit-aligned track, or taken as a standalone program.',
    },
    {
      question: 'What is the mode of delivery for TechLEARN programs?',
      answer:
        'TechLEARN uses a blended learning model — instructor-led sessions, hands-on labs, and self-paced online modules — ensuring flexibility without compromising quality.',
    },
  ],
}

// ---------------------------------------------------------------------------
// IBM ICE
// ---------------------------------------------------------------------------

export interface IBMICEProgram {
  name: string
  fullName: string
  tagline: string
  href: string
  cardImage?: string
  stats: {
    badgePrograms: string
    studentsCertified: string
    partnerInstitutes: string
  }
  trackCategories: TrackCategory[]
}

export const ibmIce: IBMICEProgram = {
  name: 'IBM ICE',
  fullName: 'IBM Innovation Centre of Excellence',
  tagline: 'Badge Programs',
  href: '/services/education/ibm-ice',
  cardImage: '/images/cards/ibm-ice-card.png',
  stats: {
    badgePrograms: '15+',
    studentsCertified: '10000+',
    partnerInstitutes: '12+',
  },
  trackCategories: [
    {
      name: 'Technology',
      trackCount: 11,
      cardImage: '/images/cards/ibm-tech-card.png',
      tracks: [
        'Artificial Intelligence',
        'Cloud Computing',
        'Cybersecurity',
        'Data Science',
        'Internet of Things (IoT)',
        'Blockchain',
        'Machine Learning',
        'DevOps',
        'Full Stack Development',
        'Mobile App Development',
        'Robotic Process Automation',
      ],
    },
    {
      name: 'Industry',
      trackCount: 6,
      cardImage: '/images/cards/ibm-industry-card.png',
      tracks: [
        'Banking & Financial Services',
        'Healthcare & Life Sciences',
        'Retail & Consumer Products',
        'Supply Chain & Logistics',
        'Telecommunications',
        'Energy & Utilities',
      ],
    },
    {
      name: 'Deep Technical Skills',
      trackCount: 8,
      cardImage: '/images/cards/ibm-deeptech-card.png',
      tracks: [
        'Quantum Computing',
        'Mainframe Development',
        'Enterprise Architecture',
        'API & Microservices',
        'Container Orchestration',
        'Database Administration',
        'Network Engineering',
        'Systems Integration',
      ],
    },
    {
      name: 'Short-term Certificates',
      trackCount: 60,
      cardImage: '/images/cards/ibm-certs-card.png',
      tracks: [
        'Python for Data Science',
        'SQL & Database Fundamentals',
        'Cloud Foundations',
        'AI Chatbot Development',
        'Web Development Essentials',
        'Project Management',
        'Agile Methodology',
        'Business Analytics',
      ],
    },
  ],
}

// ---------------------------------------------------------------------------
// Clinomic
// ---------------------------------------------------------------------------

export interface ClinomicProgram {
  name: string
  tagline: string
  href: string
  cardImage?: string
  duration: string
  coreAreas: string[]
  stats: {
    placements: string
    placementRate: string
  }
  applicationProcess: string[]
  faqs: FAQ[]
}

export const clinomic: ClinomicProgram = {
  name: 'Clinomic',
  tagline: 'Clinical Research Education Centre',
  href: '/services/education/clinomic',
  cardImage: '/images/cards/clinomic-card.png',
  duration: '6 months',
  coreAreas: [
    'Clinical Research Methodology',
    'Good Clinical Practice (GCP)',
    'Data Management',
    'Regulatory Affairs',
  ],
  stats: {
    placements: '500+',
    placementRate: '95%',
  },
  applicationProcess: ['Apply Online', 'Assessment', 'Interview', 'Enrollment'],
  faqs: [
    {
      question: 'Who can apply for the Clinomic program?',
      answer:
        'Graduates in life sciences, pharmacy, biotechnology or related fields are eligible. Fresh graduates and working professionals looking to enter clinical research are both welcome.',
    },
    {
      question: 'What kind of roles can I get after completing the program?',
      answer:
        'Graduates typically secure roles such as Clinical Research Associate (CRA), Clinical Data Manager, Pharmacovigilance Associate and Regulatory Affairs Executive at CROs and pharmaceutical companies.',
    },
    {
      question: 'Does Clinomic provide hands-on training?',
      answer:
        'Yes. The curriculum includes live case studies, mock audits, data management tool training and internship opportunities with clinical research organizations.',
    },
    {
      question: 'Is the 6-month duration full-time or part-time?',
      answer:
        'The standard program is full-time. However, select batches offer weekend or evening schedules for working professionals — please contact the admissions team for current availability.',
    },
    {
      question: 'What is the placement record for Clinomic graduates?',
      answer:
        'Clinomic maintains a 95% placement rate, with over 500 graduates placed at leading CROs, pharma companies and hospitals across India.',
    },
  ],
}

// ---------------------------------------------------------------------------
// Aggregate export
// ---------------------------------------------------------------------------

export const programs = {
  techlearn,
  ibmIce,
  clinomic,
} as const
