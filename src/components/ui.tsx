import { Fragment, type CSSProperties, type ReactNode } from 'react'
import { Link } from '@/router'

/**
 * Text split into words that rise in one after another.
 * Screen readers get the plain sentence; the animated copy is hidden from them.
 */
export function Split({ text, start = 0, step = 70, className = '' }: { text: string; start?: number; step?: number; className?: string }) {
  const words = text.split(' ')
  return (
    <>
      <span className="sr-only">{text}</span>
      <span className={`split ${className}`} aria-hidden="true">
        {words.map((w, i) => (
          <Fragment key={i}>
            <span className="split__w">
              <span style={{ '--d': `${start + i * step}ms` } as CSSProperties}>{w}</span>
            </span>
            {i < words.length - 1 ? ' ' : ''}
          </Fragment>
        ))}
      </span>
    </>
  )
}

/** Small mono label with a running index, used as each chapter's eyebrow. */
export function Kicker({ n, children }: { n?: string; children: ReactNode }) {
  return (
    <p className="kicker rv">
      {n && <span className="kicker__n">{n}</span>}
      <span className="kicker__rule" aria-hidden="true" />
      <span>{children}</span>
    </p>
  )
}

/** Oversized link to the next page that closes every page. */
export function NextPage({
  to,
  label,
  title,
  note,
  say,
}: {
  to: string
  label: string
  title: ReactNode
  note: string
  /** What the avatar says when this block scrolls into view. */
  say?: string
}) {
  return (
    <section className="next" aria-label={`Next: ${label}`} data-av="point" data-av-say={say}>
      <Link to={to} className="next__link" data-av-hover="point" data-av-hint="Let’s go!">
        <span className="next__top">
          <span className="next__k">Next</span>
          <span className="next__note">{note}</span>
        </span>
        <span className="next__title">
          <span className="next__text">{title}</span>
          <svg className="next__arrow" viewBox="0 0 64 64" aria-hidden="true">
            <path d="M14 50 50 14M20 14h30v30" />
          </svg>
        </span>
      </Link>
    </section>
  )
}

/** A hand-drawn underline that draws itself when its parent is revealed. */
export function Scribble({ color = 'var(--orange)' }: { color?: string }) {
  return (
    <svg className="scribble" viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true">
      <path pathLength={1} d="M4 16 C 60 6, 120 20, 180 11 S 270 6, 296 12" style={{ stroke: color }} />
    </svg>
  )
}
