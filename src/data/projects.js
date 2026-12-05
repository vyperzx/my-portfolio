export const projects = [
  {
    ref: 'U1',
    title: 'Debate Club Website',
    organization: 'Debate Club',
    category: 'Web · Design',
    groups: ['Web'],
    year: '2026',
    summary: 'A static informational website for a debate club.',
    highlights: [
      'Designed and developed a static informational website for a debate club.',
      'Created layouts and interface prototypes in Figma before implementation.',
    ],
    tools: ['HTML', 'CSS', 'JavaScript', 'Figma'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/vyperzx/debate-club-website',
      },
    ],
  },
  {
    ref: 'U2',
    title: 'CELPAD Website Revamp',
    organization: 'IIUM · CELPAD',
    category: 'Web · Project Management',
    groups: ['Web'],
    year: '2026',
    summary:
      "A website redesign for IIUM's Centre for Languages and Pre-University Academic Development.",
    highlights: [
      'Managed a website redesign project for CELPAD.',
      "Coordinated project activities and improved the website's structure and user experience.",
    ],
    tools: ['WordPress'],
    links: [
      {
        label: 'Official website',
        href: 'https://centre.iium.edu.my/celpad/',
      },
    ],
  },
  {
    ref: 'U3',
    title: 'CGRC Research Unit Website',
    organization: 'IIUM · CGRC',
    category: 'Web · Project Management',
    groups: ['Web'],
    year: '2026',
    summary:
      "The official website for IIUM's Cybersecurity Governance, Risk and Compliance research unit.",
    highlights: [
      'Led a team project to develop the official website for the CGRC Research Unit.',
      'Liaised with the client to gather requirements, coordinated team responsibilities, and ensured timely delivery.',
    ],
    tools: ['WordPress'],
    links: [
      {
        label: 'Official website',
        href: 'https://kulliyyah.iium.edu.my/kict/cgrc/',
      },
    ],
  },
  {
    ref: 'U4',
    title: 'Snaplingo',
    organization: 'Final Year Project',
    category: 'Mobile · AI',
    groups: ['Mobile', 'AI'],
    year: '2026',
    summary: 'A mobile language-learning application built with AI and translation tools.',
    highlights: [
      'Developed a mobile language-learning application as the Final Year Project (FYP).',
      'Awarded 2nd Runner-Up in the Best Overall Category at Innovatex (Semester 2, 2025/2026).',
      'Received the Silver Award for FYP I (BCS) at Innovatex (Semester 2, 2025/2026).',
    ],
    tools: ['Flutter', 'Firebase', 'Gemini AI', 'Google Translation API', 'Google'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/vyperzx/snaplingo',
      },
    ],
  },
  {
    ref: 'U5',
    title: 'i-Aswaq',
    category: 'Mobile · Commerce',
    groups: ['Mobile'],
    year: '2026',
    summary: 'A mobile marketplace for browsing, buying, and selling products.',
    highlights: [
      'Developed a mobile marketplace application for digital buying and selling.',
      'Implemented product listings, user authentication, and product management.',
    ],
    tools: ['Flutter', 'Firebase'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/vyperzx/i-Aswaq',
      },
    ],
  },
  {
    ref: 'U6',
    title: 'Farm Monitoring System',
    organization: 'Database Programming course',
    category: 'Database',
    groups: ['Database'],
    year: '2026',
    summary: 'A database-driven farm monitoring system for managing farm data.',
    highlights: [
      'Designed and developed a database-driven farm monitoring system.',
      'Contributed to database design and implementation to support farm data management.',
    ],
    tools: ['SQLite'],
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
