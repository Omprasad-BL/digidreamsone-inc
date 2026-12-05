export interface NavLinkItem {
  label: string
  href: string
  isActive?: boolean
}

export interface MegaMenuLink {
  label: string
  href: string
  summary?: string
}

export interface MegaMenuGroup {
  id: string
  label: string
  title: string
  description: string
  columns: 1 | 2
  items: MegaMenuLink[]
}

export const BRAND_INFO = {
  companyName: 'DigiDreamsOne Inc',
  wordmarkTop: 'DIGIDREAMSONE',
  wordmarkBottom: 'INC.',
  monogramTop: 'D',
  monogramBottom: '1',
  founderName: 'Jagadesh Divakaran',
  tagline: 'WorkForce Management & SAP SuccessFactors Advisory',
} as const

export const CONTACT_INFO = {
  primaryPhoneDisplay: '+1-437-992-3392',
  primaryPhoneHref: 'tel:+14379923392',
  ctaPhoneDisplay: '+1-437-992-3392',
  ctaPhoneHref: 'tel:+14379923392',
  email: 'Jagadesh88@gmail.com',
  emailHref: 'mailto:Jagadesh88@gmail.com',
  address: 'Ontario, Canada — Global Remote & On-Site Delivery',
} as const

export const UTILITY_LINKS: NavLinkItem[] = [
  { label: 'Home', href: '#top', isActive: true },
  { label: 'About Us', href: '#introduction' },
  { label: 'Process', href: '#process' },
  { label: 'Partners', href: '#partners' },
  { label: 'Contact Us', href: '#footer-contact' },
]

export const MEGA_MENUS: MegaMenuGroup[] = [
  {
    id: 'services',
    label: 'Services',
    title: 'Consulting Services',
    description:
      'Over 14 years of end-to-end WorkForce Software, SAP SuccessFactors Employee Central, and enterprise integration delivery.',
    columns: 1,
    items: [
      {
        label: 'WorkForce Software & Kronos',
        href: '#services',
        summary:
          'EmpCenter configuration, policy templates, accruals, timesheet debugging, and Time & Labor support.',
      },
      {
        label: 'SAP SuccessFactors & HCM',
        href: '#services',
        summary:
          'Employee Central implementations, Core HR (PA/OM), Position Management, Time Off, and S/4HANA migrations.',
      },
      {
        label: 'Enterprise Integrations & APIs',
        href: '#services',
        summary:
          'Dell Boomi, SAP Cloud Integration, OData/SFAPI, Compound Employee API, and EC–EmpCenter integration.',
      },
    ],
  },
  {
    id: 'wfm-software',
    label: 'Workforce Management Software',
    title: 'Workforce Management Software',
    description:
      'Certified WorkForce Software and SAP Employee Central execution built for complex global schedules, payroll, and compliance.',
    columns: 1,
    items: [
      {
        label: 'WorkForce Software (EmpCenter) & Time Management',
        href: '#why-choose',
        summary:
          'Workflow policy formula language, pay codes, overtime exceptions, carry-over rules, and error log resolution.',
      },
    ],
  },
  {
    id: 'industry-solutions',
    label: 'Solutions for Your Industry',
    title: 'Industries Served',
    description:
      'Proven ERP and workforce transformations delivered across regulated public-sector, energy, financial, and industrial enterprises.',
    columns: 2,
    items: [
      { label: 'Public Sector & Municipalities', href: '#industries' },
      { label: 'Energy & Natural Resources', href: '#industries' },
      { label: 'Banking & Financial Services', href: '#industries' },
      { label: 'Transportation & Rail', href: '#industries' },
      { label: 'Manufacturing & Technology', href: '#industries' },
      { label: 'Retail & Enterprise Services', href: '#industries' },
    ],
  },
  {
    id: 'team-solutions',
    label: 'Solutions for Your Team',
    title: 'Solutions for Your Team',
    description:
      'Functional design, data conversion, and reporting frameworks tailored for HR, Payroll, IT, and Operations leaders.',
    columns: 2,
    items: [
      { label: 'Human Resources & Core HR', href: '#why-choose' },
      { label: 'Payroll & Time Operations', href: '#why-choose' },
      { label: 'Information Technology & APIs', href: '#why-choose' },
      { label: 'Workforce Analytics & Reporting', href: '#why-choose' },
    ],
  },
]
