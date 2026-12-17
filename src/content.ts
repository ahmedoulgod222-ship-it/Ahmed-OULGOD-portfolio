// All portfolio copy lives here so it can be reviewed and edited in one place.
// Keep it accurate: no invented experience, certifications, clients or numbers.

import aboyaaPreview720 from '@/assets/aboyaa-preview-720.webp'
import aboyaaPreview1200 from '@/assets/aboyaa-preview-1200.webp'
import aboyaaLogo from '@/assets/aboyaa-logo.webp'
import paplaPreview720 from '@/assets/papla-preview-720.webp'
import paplaPreview1200 from '@/assets/papla-preview-1200.webp'
import paplaLogo from '@/assets/papla-logo.webp'

export const LINKS = {
  github: 'https://github.com/ahmedoulgod222-ship-it',
  linkedin: 'https://www.linkedin.com/in/ahmed-oulgod-44787835a/',
  email: 'ahmedoulgod222@gmail.com',
  repo: 'https://github.com/ahmedoulgod222-ship-it/Ahmed-OULGOD-portfolio',
} as const

/** URL-safe id for a project name, e.g. "Papla Industrie" → "papla-industrie". */
export const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-')

export const FACTS = [
  { k: 'Studying at', v: '1337 Coding School (42 Network)' },
  { k: 'Based in', v: 'Morocco' },
  { k: 'Role', v: 'Software Developer' },
  { k: 'Main focus', v: 'Cybersecurity & Linux' },
  { k: 'Interests', v: 'Full-stack · Reverse engineering' },
]

export const AREAS = [
  {
    title: 'Cybersecurity',
    text: 'How attacks work and how systems are defended against them — networking, web security and hardening a Linux machine.',
    tags: ['Security', 'Networking', 'Web security'],
  },
  {
    title: 'Linux',
    text: 'Living in the terminal: Bash scripting, and how processes, permissions and the filesystem fit together.',
    tags: ['Bash', 'Shell', 'System internals'],
  },
  {
    title: 'Full-stack development',
    text: 'Building websites end to end, from layout and interaction to the data behind them.',
    tags: ['HTML & CSS', 'JavaScript', 'TypeScript', 'React'],
  },
  {
    title: 'Reverse engineering',
    text: 'Reading programs from the outside in — what compiled code actually does, and why.',
    tags: ['C', 'Low-level'],
  },
  {
    title: 'Software development',
    text: 'Writing tools and programs with a focus on algorithms, version control and readable, maintainable code.',
    tags: ['C', 'Python', 'Git'],
  },
  {
    title: 'Digital marketing',
    text: 'How products get found and trusted online — SEO, content and clear communication.',
    tags: ['SEO', 'Content', 'Branding'],
  },
]

export const TOOLBOX = ['Linux', 'Bash', 'C', 'Python', 'HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Git']

export type FeaturedProject = {
  name: string
  type: string
  description: string
  details: string[]
  url: string
  host: string
  logo: string
  preview: { small: string; large: string }
}

export const FEATURED: FeaturedProject[] = [
  {
    name: 'AboyaaCar',
    type: 'Car rental platform',
    description:
      'A modern car-rental platform focused on clear vehicle discovery, booking, and a composed customer experience.',
    details: ['Vehicle discovery & booking', 'Arabic · French · English'],
    url: 'https://aboyaacar.com',
    host: 'aboyaacar.com',
    logo: aboyaaLogo,
    preview: { small: aboyaaPreview720, large: aboyaaPreview1200 },
  },
  {
    name: 'Papla Industrie',
    type: 'Business website',
    description:
      'A professional web presence communicating the company’s identity, services, and industrial expertise.',
    details: ['Industrial cleaning equipment', 'Morocco'],
    url: 'https://paplaindustrie.com',
    host: 'paplaindustrie.com',
    logo: paplaLogo,
    preview: { small: paplaPreview720, large: paplaPreview1200 },
  },
]

export const OTHER_WORK = [
  {
    name: 'This portfolio',
    type: 'Personal site',
    description: 'Designed and built from scratch with React, TypeScript and Vite.',
    url: LINKS.repo as string | null,
  },
]

export const JOURNEY = [
  {
    stage: 'Foundations',
    title: 'Linux & the command line',
    text: 'Where it started: switching to Linux, living in the terminal and getting comfortable breaking — and fixing — my own setup.',
  },
  {
    stage: 'Security',
    title: 'Cybersecurity',
    text: 'Networks, common vulnerabilities and how they are defended. The question “how could this break?” became the way I look at every system.',
  },
  {
    stage: 'Building',
    title: 'Websites for real businesses',
    text: 'AboyaaCar and Papla Industrie — shipping websites that real people and companies rely on.',
  },
  {
    stage: 'Now',
    title: 'Studying at 1337',
    text: 'Project-based, peer-to-peer curriculum at 1337, part of the 42 Network — no lectures, just projects, peer review and a lot of documentation. Still building on the side.',
  },
]

export const EDUCATION = [
  {
    when: 'Now',
    title: '1337 Coding School',
    where: '42 Network · Morocco',
    note: 'Project-based, peer-to-peer curriculum: programming, systems and problem solving through projects and peer review.',
    status: 'Current',
  },
  {
    when: 'Ongoing',
    title: 'Independent practice',
    where: 'Documentation, online resources & hands-on practice',
    note: 'Cybersecurity, Linux, reverse engineering and web development alongside the curriculum.',
    status: 'Ongoing',
  },
]

// ───────────────────────── Systems & Electronics (About) ─────────────────────────
// Confirmed by Ahmed: enjoys inventing and experimenting; studies and explores
// Electronics & Systems at Ibn Zohr University; interested in robotics and Arduino;
// explores how hardware, circuits, microcontrollers and technical systems work.
// No specific projects, devices or courses are claimed.
export const SYSTEMS = {
  lead: 'I enjoy inventing things and experimenting with ideas — and following them all the way down, from the software to the electronic circuits, microcontrollers and systems underneath.',
  spec: [
    { k: 'Studying', v: 'Electronics & Systems', note: 'Ibn Zohr University' },
    { k: 'Drawn to', v: 'Robotics · Arduino' },
    { k: 'Exploring', v: 'Hardware, circuits, microcontrollers & technical systems' },
    { k: 'Method', v: 'Invent → experiment → understand' },
  ],
  /** The four fields named in the figure’s title block. */
  fields: ['Electronics', 'Systems', 'Robotics', 'Arduino'],
  /** Callouts on the illustration: they describe what is in the picture. */
  marks: [
    { n: '01', label: 'Soldering iron', x: 45.6, y: 71.4 },
    { n: '02', label: 'Helping hands & magnifier', x: 59.2, y: 53.5 },
    { n: '03', label: 'Laptop', x: 90, y: 62 },
    { n: '04', label: 'Breadboard & jumper wires', x: 80, y: 91 },
    { n: '05', label: 'Reading list: electronics, embedded systems, architecture, OS', x: 17, y: 88 },
  ],
  chain: [
    { n: '01', k: 'Invent', text: 'Start from an idea and sketch how it could work.' },
    { n: '02', k: 'Circuit', text: 'Components, current and how a circuit behaves.' },
    { n: '03', k: 'Microcontroller', text: 'Arduino-style boards that sense, decide and act.' },
    { n: '04', k: 'Robot', text: 'Where code, electronics and mechanics meet.' },
    { n: '05', k: 'System', text: 'Hardware and software, working as one.' },
  ],
} as const

// ───────────────────────── GDG experience (Journey) ─────────────────────────
// Confirmed by Ahmed: Software Developer — GDG on Campus Universiapolis Agadir.
// No dates, events, responsibilities or results are claimed until he confirms them.
export const GDG = {
  role: 'Software Developer',
  org: 'GDG on Campus Universiapolis Agadir',
  rows: [
    { k: 'Role', v: 'Software Developer', text: '' },
    { k: 'Community', v: 'GDG on Campus Universiapolis Agadir', text: 'A student developer community on the Universiapolis campus.' },
    { k: 'Programme', v: 'Google Developer Groups on Campus', text: 'University-based groups for students interested in Google developer technologies.' },
    { k: 'Location', v: 'Agadir, Morocco', text: '' },
  ],
} as const
