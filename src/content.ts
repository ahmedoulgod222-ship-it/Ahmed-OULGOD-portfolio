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
  email: 'ahmed.oulgod@gmail.com',
  repo: 'https://github.com/ahmedoulgod222-ship-it/Ahmed-OULGOD-portfolio',
} as const

export const NAV = [
  { id: 'about', label: 'About' },
  { id: 'learning', label: 'Learning' },
  { id: 'work', label: 'Work' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
] as const

export const EXPLORING = [
  'linux internals',
  'web security',
  'reverse engineering',
  'full-stack apps',
  'digital marketing',
]

export const FACTS = [
  { k: 'Status', v: 'Baccalaureate, class of 2026' },
  { k: 'Based in', v: 'Morocco' },
  { k: 'Main focus', v: 'Cybersecurity & Linux' },
  { k: 'Looking toward', v: '1337 (42 Network) & UM6P' },
]

export const AREAS = [
  {
    title: 'Cybersecurity',
    text: 'How attacks work and how systems are defended against them — networking basics, web security and hardening a Linux machine.',
    tags: ['Security fundamentals', 'Networking', 'Web security'],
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
    text: 'Reading programs from the outside in — what compiled code actually does, and why. Early days, lots of curiosity.',
    tags: ['C', 'Low-level'],
  },
  {
    title: 'Software development',
    text: 'Writing small tools while learning the fundamentals: algorithms, version control and readable code.',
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
    name: 'Aluminium Cherif',
    type: 'Business website & branding',
    description: 'Business website and branding work for Aluminium Cherif.',
    url: null as string | null,
  },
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
    text: 'Where it started: switching to Linux, learning the terminal and getting comfortable breaking — and fixing — my own setup.',
  },
  {
    stage: 'Security',
    title: 'Cybersecurity fundamentals',
    text: 'Networks, common vulnerabilities and how they are defended. The question “how could this break?” became the way I look at every system.',
  },
  {
    stage: 'Building',
    title: 'Websites for real businesses',
    text: 'AboyaaCar and Papla Industrie — learning what it takes to ship something that real people and companies rely on.',
  },
  {
    stage: 'Now',
    title: 'Final year of the Baccalaureate',
    text: 'Finishing the Bac in 2026 while continuing to learn and build on the side.',
  },
  {
    stage: 'Next',
    title: '1337 & UM6P',
    text: 'The path I’m working toward: 1337, the 42 Network coding school backed by UM6P — project-based, peer-to-peer learning that fits the way I learn best.',
  },
]

export const EDUCATION = [
  {
    when: '2026',
    title: 'Baccalaureate',
    where: 'Morocco',
    note: 'Final year of high school.',
    status: 'In progress',
  },
  {
    when: 'Ongoing',
    title: 'Self-directed learning',
    where: 'Documentation, online resources & hands-on practice',
    note: 'Linux, security, web development and the fundamentals behind them.',
    status: 'Ongoing',
  },
  {
    when: 'Next',
    title: '1337 · 42 Network',
    where: 'UM6P ecosystem, Morocco',
    note: 'A goal I’m working toward — not a current enrollment.',
    status: 'Goal',
  },
]
