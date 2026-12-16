import { useEffect, useRef, useState } from 'react'
import { LINKS } from '@/content'
import { useScrolled } from '@/hooks'
import { Link, ROUTES, useRouter } from '@/router'
import { GithubIcon, LinkedInIcon } from './Icons'

const PAGES = ROUTES.filter((r) => r.id !== 'home')

export default function Nav() {
  const scrolled = useScrolled()
  const { path } = useRouter()
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  // Close the menu whenever the page changes.
  useEffect(() => setOpen(false), [path])

  // Lock scroll, close on Escape, keep focus inside the open menu.
  useEffect(() => {
    if (!open) return
    document.documentElement.classList.add('menu-open')
    panelRef.current?.querySelector<HTMLElement>('a')?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
      if (e.key === 'Tab' && panelRef.current) {
        const items = [toggleRef.current, ...panelRef.current.querySelectorAll<HTMLElement>('a')].filter(
          Boolean,
        ) as HTMLElement[]
        const first = items[0]
        const last = items[items.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.documentElement.classList.remove('menu-open')
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 900px)')
    const onChange = () => mq.matches && setOpen(false)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <div className="nav__inner">
        <Link to="/" className="nav__brand" aria-label="Ahmed Oulgod — home">
          <span className="nav__mark" aria-hidden="true">
            ao<i />
          </span>
          <span className="nav__name">Ahmed Oulgod</span>
        </Link>

        <nav aria-label="Primary" className="nav__links">
          {PAGES.map((r, i) => (
            <Link key={r.id} to={r.path}>
              <sup>0{i + 1}</sup>
              {r.label}
            </Link>
          ))}
        </nav>

        <div className="nav__social">
          <a href={LINKS.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile (opens in a new tab)">
            <GithubIcon size={17} />
          </a>
          <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile (opens in a new tab)">
            <LinkedInIcon size={16} />
          </a>
        </div>

        <button
          ref={toggleRef}
          type="button"
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>

      <div id="mobile-menu" ref={panelRef} className="menu" hidden={!open}>
        <nav aria-label="Mobile">
          <ol>
            {ROUTES.map((r, i) => (
              <li key={r.id} style={{ ['--i' as string]: i }}>
                <Link to={r.path}>
                  <span className="menu__num">0{i}</span>
                  {r.label}
                </Link>
              </li>
            ))}
          </ol>
        </nav>
        <div className="menu__foot">
          <a href={LINKS.github} target="_blank" rel="noopener noreferrer">
            GitHub <span aria-hidden="true">↗</span>
          </a>
          <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn <span aria-hidden="true">↗</span>
          </a>
          <a href={`mailto:${LINKS.email}`}>Email</a>
        </div>
      </div>
    </header>
  )
}
