export interface HeroMetric {
  value: string
  label: string
}

export interface IndustryItem {
  id: string
  label: string
  href: string
  iconName: 'resources' | 'healthcare' | 'education' | 'manufacturing' | 'public' | 'retail'
}

export const HERO_METRICS: HeroMetric[] = [
  {
    value: '14+',
    label: 'Years in SAP & WFM Consulting',
  },
  {
    value: '13+',
    label: 'Global Enterprise Engagements',
  },
]

export const INDUSTRY_ITEMS: IndustryItem[] = [
  {
    id: 'public-sector',
    label: 'Public Sector & Municipalities',
    href: '#services',
    iconName: 'public',
  },
  {
    id: 'energy-resources',
    label: 'Energy & Natural Resources',
    href: '#services',
    iconName: 'resources',
  },
  {
    id: 'banking-finance',
    label: 'Banking & Financial Services',
    href: '#services',
    iconName: 'healthcare',
  },
  {
    id: 'transportation-rail',
    label: 'Transportation & Rail',
    href: '#services',
    iconName: 'education',
  },
  {
    id: 'manufacturing-tech',
    label: 'Manufacturing & Technology',
    href: '#services',
    iconName: 'manufacturing',
  },
  {
    id: 'retail-services',
    label: 'Retail & Enterprise Services',
    href: '#services',
    iconName: 'retail',
  },
]

export const INTRODUCTION_CONTENT = {
  eyebrow: 'INTRODUCTION FOR DIGIDREAMSONE INC',
  title: 'DigiDreamsOne Inc — Empowering the Workforce with Smart Tech Solutions',
  // paragraphs: [
  //   'Led by Principal Consultant Jagadesh Divakaran, DigiDreamsOne Inc brings more than 14 years of hands-on Human Capital and Workforce Management expertise across WorkForce Software by SAP, SAP SuccessFactors Employee Central, SAP HCM, and Kronos.',
  //   'From stakeholder workshops, functional design blueprints, and legacy data conversion to Dell Boomi integrations and post-go-live hypercare, we partner with enterprise HR, Payroll, and IT teams to deliver accurate, scalable workforce transformation.',
  // ],
  paragraphs: [
    'At DigiDreamsOne Inc , we deliver intelligent workforce management solutions that streamline operations, boost precision, and empower real-time decision-making. Our comprehensive, scalable platforms—ranging from time and attendance tracking to performance optimization and advanced workforce analytics—are built to support modern enterprises in transforming the way they work.',
    'Driven by innovation, reliability, and a user-first approach, we partner with organizations to unlock the full potential of their workforce. With Dhans Technologies, you’re not just managing today—you’re confidently navigating the future of work.',
  ],
  ctaLabel: 'About Us',
  ctaHref: '#why-choose',
} as const

export interface ServiceItem {
  id: string
  title: string
  description: string
  ctaLabel: string
  ctaHref: string
  iconName: 'support' | 'continuous' | 'software'
}

export const SERVICES_SECTION = {
  eyebrow: 'OUR SERVICES',
  title: 'Empowering Innovation Through Expert WFM & SAP Services',
  items: [
    {
      id: 'wfm-empcenter',
      title: 'WorkForce Software & Kronos',
      description:
        'Complex EmpCenter policy configuration, accruals, carry-overs, timesheet debugging, batch job monitoring, and Kronos Time & Labor delivery.',
      ctaLabel: 'Read More',
      ctaHref: '#why-choose',
      iconName: 'software',
    },
    {
      id: 'sap-ec-hcm',
      title: 'SAP SuccessFactors & HCM',
      description:
        'End-to-end Employee Central implementations, Core HR (PA/OM), Position Management, Time Off, S/4HANA CATS migration, and hypercare support.',
      ctaLabel: 'Read More',
      ctaHref: '#why-choose',
      iconName: 'support',
    },
    {
      id: 'integrations-analytics',
      title: 'Integrations & Analytics',
      description:
        'Packaged EC–WFS integrations, Dell Boomi & SAP Cloud Integration, OData/SFAPI, SQL & XML trace tuning, and Report Center / ORD insights.',
      ctaLabel: 'Read More',
      ctaHref: '#why-choose',
      iconName: 'continuous',
    },
  ] satisfies ServiceItem[],
} as const

export interface StatMetric {
  id: string
  target: number
  suffix: string
  label: string
  iconName: 'users' | 'companies' | 'countries'
}

export const STATISTICS_SECTION = {
  eyebrow: 'A TRUSTED WORKFORCE TRANSFORMATION PARTNER',
  title: 'Delivering Enterprise HR & WFM Results at Scale',
  description:
    'Proven delivery across global consulting leaders and Fortune-scale enterprises across North America, Europe, and Asia-Pacific.',
  items: [
    {
      id: 'experience',
      target: 14,
      suffix: '+',
      label: 'Years of SAP & WFM Experience',
      iconName: 'users',
    },
    {
      id: 'engagements',
      target: 13,
      suffix: '+',
      label: 'Enterprise Client Implementations',
      iconName: 'companies',
    },
    {
      id: 'certifications',
      target: 5,
      suffix: '',
      label: 'SAP, WFS & Boomi Certifications',
      iconName: 'countries',
    },
  ] satisfies StatMetric[],
} as const

export interface WhyChooseItem {
  id: string
  title: string
  description: string
  iconName: 'future' | 'realtime' | 'ux'
}

export const WHY_CHOOSE_SECTION = {
  eyebrow: 'WHY CHOOSE DIGIDREAMSONE INC?',
  title: 'Your Trusted Partner for Reliable SAP & WFM Services',
  items: [
    {
      id: 'certified-expertise',
      title: 'Certified Multi-Platform Mastery',
      description:
        'SAP Certified in SuccessFactors Employee Central & ABAP NetWeaver 7.0, WorkForce Software Certified Associate, and trained in Dell Boomi & SAP Cloud Integration.',
      iconName: 'future',
    },
    {
      id: 'precision-debugging',
      title: 'Precision Data & Performance Tuning',
      description:
        'Deep technical rigor across SQL, XML trace debugging, legacy data cleanup, Report Center, and ORD analytics to keep payroll and timesheets accurate.',
      iconName: 'realtime',
    },
    {
      id: 'proven-methodology',
      title: 'End-to-End Agile, ASAP & ACTIVATE Delivery',
      description:
        'Full-lifecycle ownership spanning business workshops, gap analysis, functional blueprints, UAT scripts, cutover coordination, and hypercare support.',
      iconName: 'ux',
    },
  ] satisfies WhyChooseItem[],
} as const

export interface ProcessStep {
  id: string
  stepNumber: string
  title: string
  description: string
}

export const PROCESS_SECTION = {
  eyebrow: 'HOW WE PROCESS',
  title: 'Our Smart, Simple, Seamless Process',
  steps: [
    {
      id: 'understand-strategize',
      stepNumber: '01',
      title: 'Understand & Strategize',
      description:
        'We analyze your workforce workflows, compliance rules, and IT environment to map a clear implementation blueprint.',
    },
    {
      id: 'develop-deliver',
      stepNumber: '02',
      title: 'Develop & Deliver',
      description:
        'Our specialists configure, integrate, and launch enterprise-grade solutions with minimal disruption to daily operations.',
    },
    {
      id: 'support-evolve',
      stepNumber: '03',
      title: 'Support & Evolve',
      description:
        'Proactive monitoring, responsive multi-tier support, and continuous enhancements keep your systems aligned with growth.',
    },
  ] satisfies ProcessStep[],
} as const

export const CTA_BANNER_CONTENT = {
  eyebrow: 'GET STARTED',
  title: 'Partner with DigiDreamsOne Inc. Power Your Future.',
  description:
    'Whether you are implementing WorkForce Software, migrating SAP HCM to S/4HANA, or integrating Employee Central, get senior hands-on expertise built for operational clarity. Call directly to discuss your roadmap.',
  ctaLabel: '+1-437-992-3392',
  ctaHref: 'tel:+14379923392',
} as const

export interface PartnerItem {
  id: string
  brand: string
  role: string
  summary: string
  monogram: string
  accentColor: string
}

export const PARTNERSHIP_SECTION = {
  eyebrow: 'A GLOBAL WORKFORCE SOLUTIONS PARTNER',
  title: 'Stronger Together, Growing with Trust',
  items: [
    {
      id: 'workforce-software',
      brand: 'Workforce Software',
      role: 'Certified Partner',
      summary:
        'Certified implementation and enterprise support for global time, attendance, and complex shift scheduling.',
      monogram: 'WFS',
      accentColor: 'var(--color-secondary)',
    },
    {
      id: 'noqu-tam',
      brand: 'NoQu TAM',
      role: 'Channel Partner',
      summary:
        'Streamlined attendance management and frontline workforce tracking tailored for distributed regional teams.',
      monogram: 'NoQu',
      accentColor: 'var(--color-primary)',
    },
  ] satisfies PartnerItem[],
} as const
