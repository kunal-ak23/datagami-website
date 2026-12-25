// ---------------------------------------------------------------------------
// Products – static content data
// ---------------------------------------------------------------------------

export interface Product {
  name: string
  tagline: string
  href: string
  description: string
  features: string[]
  cardImage?: string
}

export const edudronLms: Product = {
  name: 'EduDron LMS',
  tagline: 'Learning, exams and campus administration platform',
  href: '/services/products/edudron',
  description:
    'EduDron, by Datagami, is a platform for Indian colleges and universities covering learning, exams, admissions, campus administration, governance and career guidance: AI-assisted course drafts reviewed by educators, exams with webcam invigilation, verifiable certificates, a career-interest test and the Career Bridge 360 jobs portal.',
  features: [
    'AI-Assisted Course Drafts',
    'Exams with Webcam Invigilation',
    'Verifiable Certificates',
    'Career-Interest Test',
    'Career Bridge 360 Jobs Portal',
    'Campus Administration Modules',
  ],
  cardImage: '/images/cards/edudron-lms-card.png',
}

export const totalErp: Product = {
  name: 'Total ERP',
  tagline: 'Enterprise Resource Planning',
  href: '/services/products/total-erp',
  description:
    'End-to-end enterprise resource planning solution designed to streamline operations for educational institutions and mid-size enterprises. Total ERP brings finance, HR, inventory and projects into a single unified platform.',
  features: [
    'Financial Management',
    'HR & Payroll',
    'Inventory Management',
    'Project Management',
    'Reporting & Analytics',
    'Integration APIs',
  ],
  cardImage: '/images/cards/total-erp-card.png',
}

export const products = [edudronLms, totalErp] as const
