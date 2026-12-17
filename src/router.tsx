import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react'
import { flushSync } from 'react-dom'

/*
 * A deliberately small router: History API + View Transitions.
 * Five static routes do not justify a routing dependency.
 */

export type RouteId = 'home' | 'about' | 'work' | 'journey' | 'contact' | 'notfound'

type RouteMeta = { id: RouteId; path: string; label: string; title: string; description: string }

export const SITE = 'https://ahmed-oulgod-portfolio.vercel.app'

export const ROUTES: RouteMeta[] = [
  {
    id: 'home',
    path: '/',
    label: 'Home',
    title: 'Ahmed Oulgod — Software Developer · Designer × Developer',
    description:
      'Portfolio of Ahmed Oulgod, a software developer at 1337 Coding School (42 Network) in Morocco, with interests in cybersecurity, Linux, full-stack development and reverse engineering.',
  },
  {
    id: 'about',
    path: '/about',
    label: 'About',
    title: 'About — Ahmed Oulgod',
    description:
      'About Ahmed Oulgod, a software developer at 1337 Coding School (42 Network) focused on cybersecurity and Linux, who also studies Electronics & Systems at Ibn Zohr University: story, systems & electronics, education and toolbox.',
  },
  {
    id: 'work',
    path: '/work',
    label: 'Work',
    title: 'Work — Ahmed Oulgod',
    description: 'Selected work by Ahmed Oulgod: AboyaaCar, a car-rental platform, and the Papla Industrie business website.',
  },
  {
    id: 'journey',
    path: '/journey',
    label: 'Journey',
    title: 'Journey — Ahmed Oulgod',
    description:
      'Ahmed Oulgod’s path as a developer, from Linux and cybersecurity to building real websites and 1337, his role as Software Developer at GDG on Campus Universiapolis Agadir, and the areas he focuses on today.',
  },
  {
    id: 'contact',
    path: '/contact',
    label: 'Contact',
    title: 'Contact — Ahmed Oulgod',
    description: 'Get in touch with Ahmed Oulgod about opportunities, collaborations or website projects.',
  },
]

export const NOT_FOUND: RouteMeta = {
  id: 'notfound',
  path: '',
  label: 'Not found',
  title: 'Page not found — Ahmed Oulgod',
  description: 'This page does not exist.',
}

const normalise = (p: string) => (p.length > 1 ? p.replace(/\/+$/, '') : p) || '/'
export const matchRoute = (path: string) => ROUTES.find((r) => r.path === normalise(path)) ?? NOT_FOUND

type Ctx = { path: string; route: RouteMeta; navigate: (to: string) => void }
const RouterContext = createContext<Ctx | null>(null)

/**
 * Scroll a section into view, then correct once more after fonts and images
 * above it have settled, unless the visitor has started scrolling themselves.
 */
function scrollToHash(id: string) {
  let touched = false
  const stop = () => (touched = true)
  const opts = { once: true, passive: true } as const
  window.addEventListener('wheel', stop, opts)
  window.addEventListener('touchstart', stop, opts)
  window.addEventListener('keydown', stop, opts)
  const go = () => {
    if (!touched) document.getElementById(id)?.scrollIntoView()
  }
  go()
  requestAnimationFrame(go)
  document.fonts?.ready.then(() => requestAnimationFrame(go))
  window.setTimeout(go, 450)
  window.setTimeout(() => {
    go()
    window.removeEventListener('wheel', stop)
    window.removeEventListener('touchstart', stop)
    window.removeEventListener('keydown', stop)
  }, 1100)
}

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function setMeta(selector: string, attr: string, value: string) {
  const el = document.head.querySelector(selector)
  if (el) el.setAttribute(attr, value)
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [path, setPath] = useState(() => normalise(window.location.pathname))
  const route = matchRoute(path)

  const commit = useCallback((next: string, hash: string) => {
    flushSync(() => setPath(next))
    if (hash) scrollToHash(hash.slice(1))
    else window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [])

  const navigate = useCallback(
    (to: string) => {
      const url = new URL(to, window.location.href)
      const next = normalise(url.pathname)
      if (next === normalise(window.location.pathname) && !url.hash) {
        window.scrollTo({ top: 0, behavior: reducedMotion() ? 'auto' : 'smooth' })
        return
      }
      window.history.pushState({}, '', url.pathname + url.hash)
      const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown }
      if (doc.startViewTransition && !reducedMotion()) doc.startViewTransition(() => commit(next, url.hash))
      else commit(next, url.hash)
    },
    [commit],
  )

  // Deep link with a hash (e.g. /work#papla-industrie): the target only exists after the
  // first render, so the browser's own jump misses it. Scroll once fonts have settled.
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (!id) return
    scrollToHash(decodeURIComponent(id))
  }, [])

  // Back / forward
  useEffect(() => {
    const onPop = () => setPath(normalise(window.location.pathname))
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  // Per-route title, description, canonical, Open Graph; move focus for screen readers.
  useEffect(() => {
    document.title = route.title
    const url = SITE + (route.id === 'notfound' ? path : route.path)
    setMeta('meta[name="description"]', 'content', route.description)
    setMeta('meta[property="og:title"]', 'content', route.title)
    setMeta('meta[property="og:description"]', 'content', route.description)
    setMeta('meta[property="og:url"]', 'content', url)
    setMeta('meta[name="twitter:title"]', 'content', route.title)
    setMeta('meta[name="twitter:description"]', 'content', route.description)
    setMeta('link[rel="canonical"]', 'href', url)
    let robots = document.head.querySelector<HTMLMetaElement>('meta[name="robots"][data-route]')
    if (route.id === 'notfound' && !robots) {
      robots = document.createElement('meta')
      robots.name = 'robots'
      robots.content = 'noindex'
      robots.dataset.route = ''
      document.head.appendChild(robots)
    } else if (route.id !== 'notfound') robots?.remove()
  }, [route, path])

  const value = useMemo(() => ({ path, route, navigate }), [path, route, navigate])
  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>
}

export function useRouter() {
  const ctx = useContext(RouterContext)
  if (!ctx) throw new Error('useRouter outside RouterProvider')
  return ctx
}

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & { to: string }

/** Internal link: a real <a href> (works without JS, middle-click, copy link) with client-side navigation. */
export function Link({ to, onClick, children, ...rest }: LinkProps) {
  const { navigate, path } = useRouter()
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e)
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    navigate(to)
  }
  const current = normalise(to.split('#')[0] || '/') === path && !to.includes('#')
  return (
    <a href={to} onClick={handle} aria-current={current ? 'page' : undefined} {...rest}>
      {children}
    </a>
  )
}
