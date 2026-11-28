export type Service = {
  id: string
  icon: 'business' | 'landing' | 'redesign' | 'frontend'
  title: string
  description: string
  points: string[]
}

export const services: Service[] = [
  {
    id: 'business-websites',
    icon: 'business',
    title: 'Business Websites',
    description:
      'Sites that establish credibility and turn visitors into enquiries, bookings and paying customers.',
    points: ['5–8 pages', 'Copy structure', 'SEO foundation'],
  },
  {
    id: 'landing-pages',
    icon: 'landing',
    title: 'Landing Pages',
    description:
      'Focused pages built around one goal — launching a product, promoting an offer or generating leads from paid traffic.',
    points: ['One clear goal', 'Fast to ship', 'Conversion focused'],
  },
  {
    id: 'web-apps',
    icon: 'frontend',
    title: 'Web Apps & Dashboards',
    description:
      'Booking systems, customer portals and admin dashboards with logins, a real database and M-Pesa payments built in.',
    points: ['Auth & roles', 'M-Pesa & SMS', 'Admin dashboard'],
  },
  {
    id: 'website-redesigns',
    icon: 'redesign',
    title: 'Redesigns & Rescues',
    description:
      'Take an outdated or broken site and make it fast, mobile-friendly and credible again — without losing what already ranks.',
    points: ['New visual system', 'Speed fixes', 'SEO preserved'],
  },
]
