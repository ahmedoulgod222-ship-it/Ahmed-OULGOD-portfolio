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

export const FACTS = [
  { k: 'Studying at', v: '1337 Coding School (42 Network)' },
  { k: 'Based in', v: 'Morocco' },
  { k: 'Main focus', v: 'Cybersecurity & Linux' },
  { k: 'Learning style', v: 'Project-based, peer-to-peer' },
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
    title: 'Studying at 1337',
    text: 'Project-based, peer-to-peer learning at 1337, part of the 42 Network — no lectures, just projects, peer review and a lot of documentation. Still building on the side.',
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
    title: 'Self-directed learning',
    where: 'Documentation, online resources & hands-on practice',
    note: 'Cybersecurity, Linux, reverse engineering and web development alongside the curriculum.',
    status: 'Ongoing',
  },
]
