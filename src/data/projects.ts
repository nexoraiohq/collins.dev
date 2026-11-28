export type Project = {
  id: string
  index: string
  title: string
  category: string
  description: string
  tags: string[]
  preview: 'barbershop' | 'nexora'
  href: string
  overview: string
  challenge: string
  outcome: string
  features: string[]
  stack: string[]
  scope: string
}

export const projects: Project[] = [
  {
    id: 'states-barbershop',
    index: '01',
    title: 'States Barbershop',
    category: 'Business website · Nairobi',
    description:
      'A Nairobi barbershop with a strong reputation online and no single place to send customers. The site turns a scattered presence into one page that answers every question a first-time client asks.',
    tags: ['HTML', 'CSS', 'JavaScript', 'SEO', 'WhatsApp booking'],
    preview: 'barbershop',
    href: 'https://states-barbershop.vercel.app',
    overview:
      'The shop was living across Google, Instagram and TikTok. Services, prices, the team and directions were spread over three platforms, and every booking started with a direct message.',
    challenge:
      'Make one page that a customer can land on from a Google search, understand the shop in ten seconds, and book without leaving WhatsApp.',
    outcome:
      'Services and prices, the barbers, the 302+ Google reviews and the Umoja location now sit on one fast page, with a WhatsApp booking button within reach on every screen size.',
    features: [
      'Service and price structure built for quick decisions',
      'WhatsApp booking from every section',
      'Real Google reviews used as social proof',
      'Location, hours and directions above the fold',
      'Mobile-first layout for search and social traffic',
      'Semantic markup, metadata and sitemap for local search',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'Vercel'],
    scope: 'Design, build, content structure and launch',
  },
  {
    id: 'nexora-studio',
    index: '02',
    title: 'Nexora Studio',
    category: 'Studio site · own brand',
    description:
      'The studio brand I design and build under, positioned for beauty and wellness businesses in Kenya — strategy, websites and the systems behind them.',
    tags: ['Frontend', 'SEO', 'Positioning', 'Vercel'],
    preview: 'nexora',
    href: 'https://nexoraio.vercel.app',
    overview:
      'Nexora is the studio identity behind the client work. It had to read like a business partner rather than another portfolio, and answer one question honestly: can this studio actually do what it says?',
    challenge:
      'Agencies are sold on perceived risk. The site needed process, scope and real work shown plainly — without borrowed logos or invented client quotes.',
    outcome:
      'A multi-page site with positioning, a working process, the States Barbershop case study and a contact flow that routes straight to WhatsApp.',
    features: [
      'Positioning and services structured around client outcomes',
      'Case study with brief, solution and result',
      'Reusable page sections for fast iteration',
      'On-page SEO foundations and clean semantic markup',
      'Responsive layouts across phone, tablet and desktop',
      'Deployed and maintained on Vercel',
    ],
    stack: ['React', 'TypeScript', 'CSS', 'Vercel'],
    scope: 'Strategy, copy, design and build',
  },
]
