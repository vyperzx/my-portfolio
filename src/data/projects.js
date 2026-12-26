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
    ref: 'U1',
    featured: true,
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
    featured: true,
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
    ref: 'U3',
    featured: true,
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
    ref: 'U6',
    featured: true,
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
