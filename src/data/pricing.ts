export type PricingTier = {
  id: string
  name: string
  price: string
  summary: string
  features: string[]
  cta: string
  featured?: boolean
  badge?: string
  budget: string
  need: string | null
}

export const pricing: PricingTier[] = [
  {
    id: 'launch',
    name: 'Launch',
    price: 'KES 35,000+',
    summary: 'One-page website, live in about a week',
    features: [
      'Custom design, not a template',
      'Mobile-first build',
      'Up to 6 sections',
      'WhatsApp and call buttons',
      'Page titles, metadata and sitemap',
      'Deployment and domain setup',
      'Two rounds of changes',
    ],
    cta: 'Start with Launch',
    budget: 'KES 35,000–90,000',
    need: 'Landing page',
  },
  {
    id: 'business',
    name: 'Business',
    price: 'KES 90,000+',
    summary: 'Multi-page website that sells while you work',
    features: [
      '5–8 pages, structured and written',
      'Copy and content structure',
      'SEO foundation: schema, sitemap, metadata',
      'WhatsApp booking or enquiry flow',
      'Speed and mobile optimisation',
      'Analytics and Search Console set up',
      '30 days of post-launch support',
    ],
    cta: 'Choose Business',
    featured: true,
    badge: 'Most chosen',
    budget: 'KES 90,000–180,000',
    need: 'New website',
  },
  {
    id: 'product',
    name: 'Product',
    price: 'KES 350,000+',
    summary: 'Web apps, dashboards and booking systems',
    features: [
      'Logins, roles and permissions',
      'Database and admin dashboard',
      'M-Pesa (STK push) and card payments',
      'SMS and email notifications',
      'Customer-facing portal',
      'Staging site and handover documentation',
      'Care plan for the first three months',
    ],
    cta: 'Discuss your app',
    budget: 'KES 350,000+',
    need: 'Web app / dashboard',
  },
]

export const pricingExtras = {
  line: 'Online stores and booking systems from KES 180,000. Monthly care plan KES 5,000 — hosting, backups, updates and small changes.',
  terms:
    'Payment: 50% to start, 30% at review, 20% on launch. Domain, hosting and SMS credits are billed at cost, so nothing is marked up.',
}

export const budgetOptions = [
  'KES 35,000–90,000',
  'KES 90,000–180,000',
  'KES 180,000–350,000',
  'KES 350,000+',
  'Not sure yet — advise me',
]

export const needOptions = [
  'New website',
  'Landing page',
  'Website redesign',
  'Web app / dashboard',
  'Online store / M-Pesa',
  'Website fixes',
  'Other',
]
