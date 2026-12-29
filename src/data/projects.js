// The project the board opens on.
export const openingRef = 'U4'

export const projects = [
  {
    ref: 'U7',
    featured: true,
    title: 'MotheRental',
    category: 'Web and design',
    groups: ['Web'],
    year: '2026',
    summary: 'A room rental website for single women near LRT Damai.',
    highlights: [
      'Built the photo gallery as an embroidery hoop, with pages in English and Bahasa Melayu.',
      'Made a viewing form that writes the WhatsApp message for the visitor.',
    ],
    tools: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    image: {
      file: 'motherental.webp',
      alt: 'MotheRental home page with a stitched cottage in an embroidery hoop',
    },
    links: [
      {
        label: 'Live site',
        href: 'https://motherental.vercel.app',
      },
      {
        label: 'GitHub',
        href: 'https://github.com/vyperzx/motherental',
      },
    ],
  },
  {
    ref: 'U9',
    featured: true,
    title: 'Sejenak',
    category: 'Web app',
    groups: ['Web', 'Database'],
    year: '2026',
    summary:
      'A wedding app where guests scan a QR code to share photos and videos and browse the collection.',
    highlights: [
      'Guests can choose, review and send up to 10 photos at once, in English or Bahasa Melayu.',
      'Built a private page for the couple, and runs everything on one Cloudflare Worker.',
    ],
    tools: ['JavaScript', 'Cloudflare Workers', 'Cloudflare D1', 'Cloudflare R2'],
    image: {
      file: 'sejenak.webp',
      alt: 'Sejenak guest page with vintage roses, falling petals and a button to add a photo or video',
    },
    links: [
      {
        label: 'Live demo',
        href: 'https://sejenak.raikan.workers.dev/w/OWHrFuXznpGT',
      },
    ],
  },
  {
    ref: 'U8',
    featured: true,
    title: 'NEXPOS',
    organization: 'Motion-U',
    category: 'Web and database',
    groups: ['Web', 'Database'],
    year: '2026',
    summary:
      'A point of sale and business management system for a university club.',
    highlights: [
      'Built checkout, stock, expenses, and sales and profit reports, with separate access for administrators and members.',
      'Made checkout safe for simultaneous sales, so two sellers cannot sell the same last item.',
    ],
    tools: ['Next.js', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Drizzle', 'Better Auth'],
    image: {
      file: 'nexpos.webp',
      alt: 'NEXPOS point of sale screen with sample products and a cart totalling RM 8.00',
    },
    links: [
      {
        label: 'Live site',
        href: 'https://nexpos-test.vercel.app/',
      },
    ],
  },
  {
    ref: 'U4',
    featured: true,
    title: 'Snaplingo',
    organization: 'Final Year Project',
    category: 'Mobile and AI',
    groups: ['Mobile', 'AI'],
    year: '2026',
    summary:
      'A mobile language-learning app that turns a photo into a short lesson, using AI and translation tools.',
    highlights: [
      'Awarded 2nd Runner-Up in the Best Overall Category at Innovatex (Semester 2, 2025/2026).',
      'Received the Silver Award for FYP I (BCS) at Innovatex (Semester 2, 2025/2026).',
    ],
    tools: ['Flutter', 'Firebase', 'Gemini AI', 'Google Cloud Vision', 'Google Translation API'],
    image: {
      file: 'snaplingo.webp',
      full: 'snaplingo-full.webp',
      alt: 'Snaplingo scan result translating a photo of a flower to the Malay word bunga',
    },
  },
  {
    ref: 'U10',
    featured: true,
    title: 'Android King',
    category: 'Web and design',
    groups: ['Web'],
    year: '2026',
    summary:
      'A website for renting a racing simulator rig and learning to drift online.',
    highlights: [
      'Built a 3D rig that visitors can turn, and that changes to match the setup they choose.',
      'Made a lesson library and a rental form that writes the WhatsApp message for the visitor.',
    ],
    tools: ['HTML', 'CSS', 'JavaScript', 'Three.js'],
    image: {
      file: 'android-king.webp',
      alt: 'Android King home page with a 3D racing simulator rig on a dark green background',
    },
    links: [
      {
        label: 'Live site',
        href: 'https://androidking.pages.dev/',
      },
    ],
  },
  {
    ref: 'U11',
    featured: true,
    title: 'Invoicer',
    category: 'Web app',
    groups: ['Web'],
    year: '2026',
    summary:
      'A private tool that turns a WhatsApp order message into a finished invoice PDF for a print shop.',
    highlights: [
      'Reads the items, quantities and prices from the message and shows the invoice beside it.',
      'Creates the PDF in the browser and installs on a phone like an app.',
    ],
    tools: ['JavaScript', 'pdf-lib', 'PDF.js', 'PWA'],
    image: {
      file: 'invoicer.webp',
      alt: 'Invoicer with a sample order message beside the invoice it creates, using made-up details',
    },
  },
  {
    ref: 'U5',
    featured: true,
    title: 'i-Aswaq',
    category: 'Mobile commerce',
    groups: ['Mobile'],
    year: '2026',
    summary: 'A mobile marketplace for browsing, buying, and selling products.',
    highlights: [
      'Implemented product listings, user authentication, and product management.',
    ],
    tools: ['Flutter', 'Firebase'],
    image: {
      file: 'i-aswaq.webp',
      full: 'i-aswaq-full.webp',
      alt: 'i-Aswaq home screen with featured items for sale and their prices',
    },
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/vyperzx/i-Aswaq',
      },
    ],
  },
  {
    ref: 'U1',
    featured: false,
    title: 'Debate Club Website',
    organization: 'Debate Club',
    category: 'Web and design',
    groups: ['Web'],
    year: '2026',
    summary: 'A static informational website for a debate club.',
    highlights: [
      'Designed and developed the site, starting from layouts and interface prototypes in Figma.',
    ],
    tools: ['HTML', 'CSS', 'JavaScript', 'Figma'],
    image: {
      file: 'debate-club.webp',
      alt: 'Debate club home page with questions and answers beside announcements',
    },
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/vyperzx/debate-club-website',
      },
    ],
  },
  {
    ref: 'U2',
    featured: false,
    title: 'CELPAD Website Revamp',
    organization: 'CELPAD, IIUM',
    category: 'Web and project management',
    groups: ['Web'],
    year: '2026',
    summary:
      "A website redesign for IIUM's Centre for Languages and Pre-University Academic Development.",
    highlights: [
      'Managed the project and coordinated its activities.',
      "Improved the website's structure and user experience.",
    ],
    tools: ['WordPress'],
    image: {
      file: 'celpad.webp',
      alt: 'CELPAD home page with its navigation and a view of the centre',
    },
    links: [
      {
        label: 'Official website',
        href: 'https://centre.iium.edu.my/celpad/',
      },
    ],
  },
  {
    ref: 'U3',
    featured: false,
    title: 'CGRC Research Unit Website',
    organization: 'CGRC, IIUM',
    category: 'Web and project management',
    groups: ['Web'],
    year: '2026',
    summary:
      "The official website for IIUM's Cybersecurity Governance, Risk and Compliance research unit.",
    highlights: [
      'Led the team, coordinating responsibilities and timely delivery.',
      'Liaised with the client to gather requirements.',
    ],
    tools: ['WordPress'],
    image: {
      file: 'cgrc.webp',
      alt: 'CGRC research unit home page with a team photo and introduction',
    },
    links: [
      {
        label: 'Official website',
        href: 'https://kulliyyah.iium.edu.my/kict/cgrc/',
      },
    ],
  },
  {
    ref: 'U6',
    featured: false,
    title: 'Farm Monitoring System',
    organization: 'Database Programming course',
    category: 'Database',
    groups: ['Database'],
    year: '2026',
    summary: 'A database-driven farm monitoring system for managing farm data.',
    highlights: [
      'Contributed to the database design and implementation.',
    ],
    tools: ['Oracle Database'],
    image: {
      file: 'farm-monitoring.svg',
      alt: 'Diagram of the six linked tables in the farm database',
    },
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/vyperzx/farm-monitoring-system',
      },
    ],
  },
]

const filterOrder = ['Web', 'Mobile', 'AI', 'Database']
const projectGroups = [...new Set(projects.flatMap((project) => project.groups ?? []))]
const orderedGroups = [
  ...filterOrder.filter((group) => projectGroups.includes(group)),
  ...projectGroups.filter((group) => !filterOrder.includes(group)),
]

export const projectFilters = ['All', ...orderedGroups]
