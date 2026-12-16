import { LINKS } from '@/content'
import { Fragment } from 'react'
import { Link, ROUTES } from '@/router'

/** Deep links to sections inside a page. */
const SUB: Partial<Record<string, { to: string; label: string }>> = {
  about: { to: '/about#systems', label: 'Systems & Electronics' },
  journey: { to: '/journey#gdg', label: 'GDG on Campus' },
}

export default function Footer() {
  const toTop = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
  }
  return (
    <footer className="footer" data-av="thumbs" data-av-say="Thanks for stopping by!" data-av-dock="right">
      <div className="wrap">
        <div className="footer__grid">
          <p className="footer__sign">
            Ahmed <em>Oulgod</em>
          </p>
          <nav aria-label="Footer pages" className="footer__col">
            <p className="footer__k">Pages</p>
            {ROUTES.map((r) => (
              <Fragment key={r.id}>
                <Link to={r.path}>{r.label}</Link>
                {SUB[r.id] && (
                  <Link to={SUB[r.id]!.to} className="footer__sub">
                    {SUB[r.id]!.label}
                  </Link>
                )}
              </Fragment>
            ))}
          </nav>
          <nav aria-label="Social" className="footer__col">
            <p className="footer__k">Elsewhere</p>
            <a href={LINKS.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href={`mailto:${LINKS.email}`}>Email</a>
          </nav>
          <div className="footer__col">
            <p className="footer__k">Colophon</p>
            <p>Set in Syne, Instrument Serif, Manrope, DM Mono &amp; Caveat Brush. Built with React &amp; Vite.</p>
          </div>
        </div>
        <div className="footer__base">
          <span>© {new Date().getFullYear()} Ahmed Oulgod</span>
          <span className="footer__motto">Build · Learn · Improve · Repeat</span>
          <button type="button" className="footer__top" onClick={toTop}>
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  )
}
