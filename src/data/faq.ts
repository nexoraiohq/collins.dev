export type FaqItem = {
  question: string
  answer: string
}

export const faq: FaqItem[] = [
  {
    question: 'How much does a website cost?',
    answer:
      'A one-page site starts at KES 35,000, a multi-page business website at KES 90,000, and booking systems or web apps at KES 180,000–350,000+. The published prices are starting points: you get a written scope and a fixed quote after a short call, before any work begins.',
  },
  {
    question: 'How do payments work?',
    answer:
      '50% to start, 30% when you review the staging site, and 20% on launch. M-Pesa or bank transfer, with an invoice and receipt for each payment. No full upfront payment.',
  },
  {
    question: 'How long does a project take?',
    answer:
      'A one-page site is usually live in about a week. A multi-page business website takes two to three weeks. A web app or booking system is typically four to eight weeks depending on scope.',
  },
  {
    question: 'Do you build web apps, not just websites?',
    answer:
      'Yes. Booking systems, customer portals and admin dashboards with logins, user roles, a database, M-Pesa payments and SMS or email notifications. React and TypeScript on the frontend, deployed on Vercel with a managed database.',
  },
  {
    question: 'Do I need to provide the content?',
    answer:
      'You can send your own text and photos, or I structure the pages and write the copy from a short interview. Most clients prefer the second option — it is included in the Business and Product packages.',
  },
  {
    question: 'Do you work with clients outside Kenya?',
    answer:
      'Yes. I work remotely with clients anywhere, and quote in KES or USD. Calls are on WhatsApp, Google Meet or Zoom, and the staging site is shared so you always see progress.',
  },
  {
    question: 'Who owns the website and the hosting?',
    answer:
      'You do. The domain, hosting and all accounts are created in your name, and you get the code repository at handover. There is no lock-in and nothing is held hostage.',
  },
  {
    question: 'Do you provide support after launch?',
    answer:
      'Every project includes 30 days of fixes after launch. After that, the care plan is KES 5,000 a month for hosting management, backups, updates and small changes — cancel anytime.',
  },
  {
    question: 'Can you add WhatsApp or M-Pesa?',
    answer:
      'Yes. WhatsApp booking and enquiry flows are standard. M-Pesa STK push, card payments and automated SMS confirmations are available in the Product package.',
  },
]
