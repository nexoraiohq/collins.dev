export const credibility = {
  heading: 'Built with a modern frontend stack',
  items: ['React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Git', 'Vercel'],
  signals: ['Responsive', 'Fast', 'SEO-ready', 'Mobile-first'],
}

export type StackGroup = {
  label: string
  items: string[]
}

export const stack: StackGroup[] = [
  {
    label: 'Frontend',
    items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Tailwind CSS'],
  },
  {
    label: 'Development',
    items: ['Git', 'GitHub', 'Vite', 'VS Code'],
  },
  {
    label: 'Deployment',
    items: ['Vercel'],
  },
]

export const heroStack = [
  'React',
  'TypeScript',
  'JavaScript',
  'HTML',
  'CSS',
  'Tailwind CSS',
]

export const whyChoose = [
  {
    number: '01',
    title: 'Fixed scope, fixed price',
    description:
      'You get a written scope and a fixed quote before work starts, so the price you agree is the price you pay.',
  },
  {
    number: '02',
    title: 'Built for a phone first',
    description:
      'Most of your visitors arrive on a phone with a weak connection. Everything is designed and tested for that first.',
  },
  {
    number: '03',
    title: 'You own everything',
    description:
      'Domain, hosting, accounts and the code repository are in your name at handover. No lock-in, nothing held hostage.',
  },
  {
    number: '04',
    title: 'Support after launch',
    description:
      'Launch is the start, not the end. A monthly care plan keeps the site updated, backed up and slowly improving.',
  },
]
