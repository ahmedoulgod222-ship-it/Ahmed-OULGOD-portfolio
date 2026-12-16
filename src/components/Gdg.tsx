import { useRef, type CSSProperties } from 'react'
import { Kicker, Split } from '@/components/ui'
import { GDG } from '@/content'
import { useScrollProgress } from '@/hooks'

/**
 * GDG on Campus — an editorial record: an oversized typographic "GDG" mark with
 * four dots (a nod to the community's colours, not an official logo), and a
 * timeline whose four-colour rule fills as you scroll.
 */
export default function Gdg() {
  const section = useRef<HTMLElement>(null)
  const line = useRef<HTMLOListElement>(null)
  useScrollProgress(section, '--p', 0.4)
  useScrollProgress(line, '--t', 0.55)

  return (
    <section
      id="gdg"
      ref={section}
      className="gdg"
      aria-labelledby="gdg-title"
      data-av="cheer"
      data-av-say="Part of the GDG crew!"
    >
      <div className="wrap gdg__grid">
        <div className="gdg__mark rv" aria-hidden="true" data-av-hover="thumbs" data-av-hint="Software Developer @ GDG!">
          <p className="gdg__letters">
            {'GDG'.split('').map((ch, i) => (
              <span key={i} style={{ '--i': i } as CSSProperties}>
                {ch}
              </span>
            ))}
          </p>
          <p className="gdg__dots">
            <i />
            <i />
            <i />
            <i />
          </p>
          <p className="gdg__on">on Campus</p>
          <p className="gdg__coord">
            <span>UNIVERSIAPOLIS</span>
            <span>AGADIR · MA</span>
          </p>
        </div>

        <div className="gdg__body">
          <Kicker n="✦">Community</Kicker>
          <h2 id="gdg-title" className="gdg__title rv">
            <span className="disp">
              <Split text={GDG.role} />
            </span>
            <span className="serif-i">
              <Split text="in the GDG community." start={220} />
            </span>
          </h2>
          <p className="gdg__org rv">
            <span className="gdg__at">@</span> {GDG.org}
          </p>

          <ol ref={line} className="gdg__line" aria-label="GDG on Campus, at a glance">
            {GDG.rows.map((r, i) => (
              <li key={r.k} className="rv" style={{ '--i': i, '--at': (i + 0.5) / GDG.rows.length } as CSSProperties}>
                <span className="gdg__node" aria-hidden="true" />
                <span className="gdg__k">
                  {String(i + 1).padStart(2, '0')} · {r.k}
                </span>
                <span className="gdg__v">{r.v}</span>
                {r.text && <span className="gdg__t">{r.text}</span>}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
