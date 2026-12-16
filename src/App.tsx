import { useEffect, useRef } from 'react'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import Home from '@/pages/Home'
import About from '@/pages/About'
import Work from '@/pages/Work'
import Journey from '@/pages/Journey'
import Contact from '@/pages/Contact'
import NotFound from '@/pages/NotFound'
import Avatar from '@/avatar/Avatar'
import { useReveal } from '@/hooks'
import { RouterProvider, useRouter, type RouteId } from '@/router'

const PAGES: Record<RouteId, () => React.JSX.Element> = {
  home: Home,
  about: About,
  work: Work,
  journey: Journey,
  contact: Contact,
  notfound: NotFound,
}

function Shell() {
  const { route, path } = useRouter()
  const first = useRef(true)
  useReveal(path)

  // After client-side navigation, move focus to the new page's heading for screen readers and keyboards.
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    const h = document.querySelector<HTMLElement>('main h1')
    if (h) {
      if (!h.hasAttribute('tabindex')) h.setAttribute('tabindex', '-1')
      h.focus({ preventScroll: true })
    }
  }, [path])

  const Page = PAGES[route.id]
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Nav />
      <main id="main" key={path} className={`page page--${route.id}`}>
        <Page />
      </main>
      <Footer />
      <Avatar />
    </>
  )
}

export default function App() {
  return (
    <RouterProvider>
      <Shell />
    </RouterProvider>
  )
}
