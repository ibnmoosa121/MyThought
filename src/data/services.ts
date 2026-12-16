export type ServiceKey = 'software' | 'consultancy' | 'talent' | 'design' | 'ventures' | 'fintech' | 'ai-analytics' | 'logistics'

export interface ServiceContent {
  key: ServiceKey
  title: string
  subtitle: string
  bullets: string[]
  bgImage: string
  cta: string
  theme: {
    text: string
    bg: string
    hoverBg: string
    hoverText: string
    gradient: string
    waveColor: string
    plasmaColor: string
  }
}

export const services: Record<ServiceKey, ServiceContent> = {
  software: {
    key: 'software',
    title: 'Software & Technology',
    subtitle: 'Custom development, Cloud & DevOps, and AI solutions',
    bullets: [
      'Web & Mobile product engineering',
      'Cloud & DevOps automation (CI/CD, IaC)',
      'AI/ML pipelines and data platforms',
      'Security, compliance, and observability',
    ],
    bgImage:
      'https://images.unsplash.com/photo-1518770660431-4633f4f9de7b?q=75&w=1200&auto=format&fit=crop',
    cta: 'Build With Us',
    theme: {
      text: 'text-blue-500',
      bg: 'bg-blue-500',
      hoverBg: 'group-hover:bg-blue-500',
      hoverText: 'group-hover:text-blue-500',
      gradient: 'from-[#4F46E5] via-[#0EA5E9] to-[#22D3EE]',
      waveColor: 'rgba(59, 130, 246, 0.3)',
      plasmaColor: '#3B82F6',
    }
  },
  consultancy: {
    key: 'consultancy',
    title: 'Consultancy & Strategy',
    subtitle: 'Dubai & KSA expansion, market entry, and operations',
    bullets: [
      'Market intelligence and strategy workshops',
      'Entity setup and compliance guidance',
      'Operations optimization and automation',
      'Partnership and ecosystem mapping',
    ],
    bgImage:
      'https://images.unsplash.com/photo-1504805572947-34fad45aed93?q=75&w=1200&auto=format&fit=crop',
    cta: 'Consult With Us',
    theme: {
      text: 'text-emerald-500',
      bg: 'bg-emerald-500',
      hoverBg: 'group-hover:bg-emerald-500',
      hoverText: 'group-hover:text-emerald-500',
      gradient: 'from-[#059669] via-[#10B981] to-[#34D399]',
      waveColor: 'rgba(16, 185, 129, 0.3)',
      plasmaColor: '#10B981',
    }
  },
  talent: {
    key: 'talent',
    title: 'Talent & Staffing',
    subtitle: 'Vetted professionals and operational teams across tech, logistics, and retail',
    bullets: [
      'Omni-Sector Staffing',
      'Last-Mile & Fleet Recruitment',
      'IT & PMO Augmentation',
      'Full-Scale Compliance (KSA/UAE)',
    ],
    bgImage:
      'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=75&w=1200&auto=format&fit=crop',
    cta: 'Find Talent',
    theme: {
      text: 'text-zinc-300',
      bg: 'bg-zinc-400',
      hoverBg: 'group-hover:bg-zinc-600',
      hoverText: 'group-hover:text-zinc-300',
      gradient: 'from-[#F4F4F5] via-[#A1A1AA] to-[#52525B]',
      waveColor: 'rgba(212, 212, 216, 0.3)',
      plasmaColor: '#D4D4D8',
    }
  },
  design: {
    key: 'design',
    title: 'Design & Creative',
    subtitle: 'Growth campaigns, branding, and digital experiences',
    bullets: [
      'UI/UX design and prototyping',
      'Brand identity and visual systems',
      'Creative content production pipelines',
      'Performance marketing and analytics',
    ],
    bgImage:
      'https://images.unsplash.com/photo-1556761175-b413da4baf72?q=75&w=1200&auto=format&fit=crop',
    cta: 'Create With Us',
    theme: {
      text: 'text-pink-500',
      bg: 'bg-pink-500',
      hoverBg: 'group-hover:bg-pink-500',
      hoverText: 'group-hover:text-pink-500',
      gradient: 'from-[#6366F1] via-[#D946EF] via-[#F43F5E] to-[#F59E0B]',
      waveColor: 'rgba(217, 70, 239, 0.3)',
      plasmaColor: '#EC4899',
    }
  },
  ventures: {
    key: 'ventures',
    title: 'Ventures & Innovation',
    subtitle: 'Early-stage capital, product co-building, and market distribution for startups',
    bullets: [
      'Early-stage capital and strategic support',
      'Technical co-founder and product incubation',
      'Access to global network of partners',
      'Go-to-market acceleration',
    ],
    bgImage:
      'https://images.unsplash.com/photo-1626013261137-ee9872e2fb00?q=75&w=1200&auto=format&fit=crop',
    cta: 'Partner With Us',
    theme: {
      text: 'text-amber-500',
      bg: 'bg-amber-500',
      hoverBg: 'group-hover:bg-amber-500',
      hoverText: 'group-hover:text-amber-500',
      gradient: 'from-[#F59E0B] via-[#F97316] to-[#FACC15]',
      waveColor: 'rgba(245, 158, 11, 0.3)',
      plasmaColor: '#F59E0B',
    }
  },
  fintech: {
    key: 'fintech',
    title: 'FinTech & Banking',
    subtitle: 'Payments, compliance systems, and financial ledgers',
    bullets: [
      'Payment orchestration and compliance (PCI, AML)',
      'Ledger and reconciliation systems',
      'Risk scoring and fraud detection with ML',
      'Real-time dashboards and analytics',
    ],
    bgImage:
      'https://images.unsplash.com/photo-1563986768609-322da13575f3?q=75&w=1200&auto=format&fit=crop',
    cta: 'Explore FinTech',
    theme: {
      text: 'text-teal-500',
      bg: 'bg-teal-500',
      hoverBg: 'group-hover:bg-teal-500',
      hoverText: 'group-hover:text-teal-500',
      gradient: 'from-[#0D9488] via-[#06B6D4] to-[#10B981]',
      waveColor: 'rgba(13, 148, 136, 0.3)',
      plasmaColor: '#14B8A6',
    }
  },
  'ai-analytics': {
    key: 'ai-analytics',
    title: 'AI & Data Analytics',
    subtitle: 'Data pipelines, machine learning models, and enterprise reporting',
    bullets: [
      'Machine Learning & Predictive Modeling',
      'Natural Language Processing (NLP)',
      'Data Visualization & Business Intelligence',
      'AI Strategy & Implementation',
    ],
    bgImage:
      'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=75&w=1200&auto=format&fit=crop',
    cta: 'Explore AI Solutions',
    theme: {
      text: 'text-indigo-400',
      bg: 'bg-indigo-500',
      hoverBg: 'group-hover:bg-indigo-500',
      hoverText: 'group-hover:text-indigo-500',
      gradient: 'from-[#4F46E5] via-[#6366F1] to-[#818CF8]',
      waveColor: 'rgba(79, 70, 229, 0.3)',
      plasmaColor: '#6366F1',
    }
  },
  logistics: {
    key: 'logistics',
    title: 'Logistics & Fleet',
    subtitle: 'International freight forwarding, customs clearance, and fleet tracking',
    bullets: [
      'Real-time Vessel Tracking & Status',
      'Automated Customs Clearance & Compliance',
      'Blockchain-secured Supply Chain',
      'Global Route Optimization',
    ],
    bgImage:
      'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?q=75&w=1200&auto=format&fit=crop',
    cta: 'Explore Logistics',
    theme: {
      text: 'text-cyan-500',
      bg: 'bg-cyan-500',
      hoverBg: 'group-hover:bg-cyan-500',
      hoverText: 'group-hover:text-cyan-500',
      gradient: 'from-[#0891B2] via-[#06B6D4] to-[#22D3EE]',
      waveColor: 'rgba(6, 182, 212, 0.3)',
      plasmaColor: '#06B6D4',
    }
  },
}
