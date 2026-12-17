import { useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { Kicker, Split } from '@/components/ui'
import { SYSTEMS } from '@/content'
import { useScrollProgress } from '@/hooks'
import bench1402 from '@/assets/systems/bench-1402.webp'
import bench840 from '@/assets/systems/bench-840.webp'

const FINE = '(hover: hover) and (pointer: fine)'
const REDUCED = '(prefers-reduced-motion: reduce)'

/**
 * Systems & Electronics — a "lab sheet": the bench illustration as a large
 * technical figure (corner marks, dimension lines, numbered callouts, a loupe),
 * beside an editorial spec column, then an idea → system signal chain.
 */
export default function Systems() {
  const section = useRef<HTMLElement>(null)
  const media = useRef<HTMLDivElement>(null)
  const loupe = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState<number | null>(null)
  useScrollProgress(section, '--p', 0.35)

  // Hover: a gentle tilt of the frame and a loupe that magnifies the full-size image.
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!window.matchMedia(FINE).matches || window.matchMedia(REDUCED).matches) return
    const m = media.current
    const l = loupe.current
    if (!m || !l) return
    const r = m.getBoundingClientRect()
    const x = e.clientX - r.left
    const y = e.clientY - r.top
    const fig = m.closest<HTMLElement>('.sys__frame')
    fig?.style.setProperty('--rx', `${((y / r.height - 0.5) * -3).toFixed(2)}deg`)
    fig?.style.setProperty('--ry', `${((x / r.width - 0.5) * 3).toFixed(2)}deg`)
    const zoom = 2
    const size = l.offsetWidth
    l.style.transform = `translate3d(${x - size / 2}px, ${y - size / 2}px, 0)`
    l.style.backgroundSize = `${r.width * zoom}px ${r.height * zoom}px`
    l.style.backgroundPosition = `${-(x * zoom - size / 2)}px ${-(y * zoom - size / 2)}px`
  }
  const onLeave = () => {
    const fig = media.current?.closest<HTMLElement>('.sys__frame')
    fig?.style.setProperty('--rx', '0deg')
    fig?.style.setProperty('--ry', '0deg')
  }

  return (
    <section
      id="systems"
      ref={section}
      className="sys"
      aria-labelledby="sys-title"
      data-av="point"
      data-av-say="Welcome to the lab →"
    >
      <div className="wrap sys__grid">
        <header className="sys__head">
          <Kicker n="02">Systems &amp; Electronics</Kicker>
          <h2 id="sys-title" className="sys__title rv">
            <span className="disp">
              <Split text="From code" />
            </span>
            <span className="disp">
              <Split text="down to the" start={140} />
            </span>
            <span className="serif-i">
              <Split text="circuit." start={320} />
            </span>
          </h2>
          <p className="sys__lead rv">{SYSTEMS.lead}</p>
          <dl className="sys__spec">
            {SYSTEMS.spec.map((s, i) => (
              <div key={s.k} className="rv" style={{ '--i': i + 1 } as CSSProperties}>
                <dt>{s.k}</dt>
                <dd>
                  {s.v}
                  {'note' in s && <span className="sys__note">{s.note}</span>}
                </dd>
              </div>
            ))}
          </dl>
        </header>

        <figure className="sys__fig rv">
          <div className="sys__frame">
            <span className="sys__corner sys__corner--tl" aria-hidden="true" />
            <span className="sys__corner sys__corner--tr" aria-hidden="true" />
            <span className="sys__corner sys__corner--bl" aria-hidden="true" />
            <span className="sys__corner sys__corner--br" aria-hidden="true" />
            <p className="sys__dim sys__dim--top" aria-hidden="true">
              <span>FIG. 01 — THE BENCH</span>
            </p>
            <p className="sys__dim sys__dim--side" aria-hidden="true">
              <span>5 : 4</span>
            </p>
            <p className="sys__meta" aria-hidden="true">
              <span>SHEET 02</span>
              <span>REV A</span>
              <span>SCALE 1:1</span>
            </p>
            <div
              ref={media}
              className="sys__media"
              onPointerMove={onMove}
              onPointerLeave={onLeave}
              data-av-hover="glasses"
              data-av-hint="Let me zoom in…"
            >
              <img
                src={bench1402}
                srcSet={`${bench840} 840w, ${bench1402} 1402w`}
                sizes="(min-width: 1024px) 60vw, 100vw"
                width={1402}
                height={1122}
                alt="Ahmed’s avatar on a white background at his electronics desk, in safety glasses, soldering a circuit board held under a magnifier. On the desk: books on electronics, embedded systems, computer architecture and operating systems, a mug of pens, a solder spool, screwdrivers, a breadboard with jumper wires and his laptop."
                loading="lazy"
                decoding="async"
              />
              <Traces />
              <div className="sys__block" aria-hidden="true">
                <p className="sys__block-h">
                  <span>Disciplines</span>
                  <span>FIG. 01</span>
                </p>
                <ol>
                  {SYSTEMS.fields.map((f, i) => (
                    <li key={f} style={{ '--i': i } as CSSProperties}>
                      <b>{String(i + 1).padStart(2, '0')}</b>
                      {f}
                    </li>
                  ))}
                </ol>
                <p className="sys__block-f">
                  <span>Status</span>
                  <span>Exploring</span>
                </p>
              </div>
              <span className="sys__scan" aria-hidden="true" />
              {SYSTEMS.marks.map((m, i) => (
                <span
                  key={m.n}
                  className={`sys__mark${m.x > 55 ? ' sys__mark--l' : ''}${active === i ? ' is-on' : ''}`}
                  style={{ left: `${m.x}%`, top: `${m.y}%`, '--i': i } as CSSProperties}
                  onPointerEnter={() => setActive(i)}
                  onPointerLeave={() => setActive(null)}
                  aria-hidden="true"
                >
                  <b>{m.n}</b>
                  <em>{m.label}</em>
                </span>
              ))}
              <div ref={loupe} className="sys__loupe" style={{ backgroundImage: `url(${bench1402})` }} aria-hidden="true" />
            </div>
          </div>
          <figcaption className="sys__legend">
            <ol>
              {SYSTEMS.marks.map((m, i) => (
                <li
                  key={m.n}
                  className={active === i ? 'is-on' : ''}
                  onPointerEnter={() => setActive(i)}
                  onPointerLeave={() => setActive(null)}
                >
                  <span>{m.n}</span> {m.label}
                </li>
              ))}
            </ol>
          </figcaption>
        </figure>

        <div className="sys__chain rv">
          <p className="sys__chain-k">
            <span>SIGNAL CHAIN</span>
            <span>idea → system</span>
          </p>
          <ol>
            {SYSTEMS.chain.map((c, i) => (
              <li key={c.n} style={{ '--i': i } as CSSProperties}>
                <ChainIcon i={i} />
                <span className="sys__chain-n">{c.n}</span>
                <h3>{c.k}</h3>
                <p>{c.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

/**
 * Faint PCB traces drawn into the empty white top-left of the figure: tracks with
 * 45° bends, vias and a small IC footprint. Coordinates are in image pixels.
 */
function Traces() {
  return (
    <svg className="sys__traces" viewBox="0 0 1402 1122" preserveAspectRatio="none" aria-hidden="true">
      <g className="sys__tracks">
        <path pathLength={1} d="M40 120h120l40 40h90" />
        <path pathLength={1} d="M40 160h96l40 40h40v60l30 30h64" />
        <path pathLength={1} d="M70 400v-90l40-40h56" />
        <path pathLength={1} d="M110 440v-60l30-30h110l40-40" />
        <path pathLength={1} d="M290 160h80l30-30V70" />
        <path pathLength={1} d="M280 230h100" />
      </g>
      <g className="sys__ic">
        <rect x="200" y="200" width="80" height="56" rx="4" />
        <path d="M212 200v-10M228 200v-10M244 200v-10M260 200v-10M212 256v10M228 256v10M244 256v10M260 256v10" />
      </g>
      <g className="sys__vias">
        <circle cx="40" cy="120" r="7" />
        <circle cx="40" cy="160" r="7" />
        <circle cx="70" cy="400" r="7" />
        <circle cx="110" cy="440" r="7" />
        <circle cx="400" cy="70" r="7" />
        <circle cx="380" cy="230" r="7" />
        <circle cx="290" cy="310" r="7" />
      </g>
    </svg>
  )
}

/** Line-art component icons, drawn in when the chain is revealed. */
function ChainIcon({ i }: { i: number }) {
  const paths: Record<number, React.JSX.Element> = {
    // Idea: a bulb with a filament
    0: (
      <>
        <path pathLength={1} d="M24 38c0-6-8-9-8-18a12 12 0 0 1 24 0c0 9-8 12-8 18Z" />
        <path pathLength={1} d="M25 44h10M26 49h8M26 30l4-6 4 6" />
      </>
    ),
    // Circuit: resistor zig-zag, capacitor, ground
    1: (
      <>
        <path pathLength={1} d="M4 24h10l3-6 5 12 5-12 5 12 3-6h6" />
        <path pathLength={1} d="M41 14v20M47 14v20M47 24h9M52 24v12M47 36h10M49 40h6" />
      </>
    ),
    // Microcontroller board: an Arduino-style outline with headers and a chip
    2: (
      <>
        <path pathLength={1} d="M6 14h46l4 4v24H6Z" />
        <path pathLength={1} d="M12 18h28M12 38h34M22 24h14v10H22ZM24 24v-2M28 24v-2M32 24v-2M24 34v2M28 34v2M32 34v2" />
      </>
    ),
    // Robot: a two-segment arm with a gripper on a base
    3: (
      <>
        <path pathLength={1} d="M10 50h24M14 50l4-8h8l4 8M22 42 18 26l18-10" />
        <path pathLength={1} d="M36 16l8-2M36 16l6 6M44 14l4 4M42 22l4-2" />
        <circle pathLength={1} cx="18" cy="26" r="3" />
        <circle pathLength={1} cx="36" cy="16" r="3" />
      </>
    ),
    // System: three blocks wired together
    4: (
      <>
        <path pathLength={1} d="M6 10h18v12H6ZM36 10h18v12H36ZM21 36h18v12H21Z" />
        <path pathLength={1} d="M24 16h12M15 22v8h15v6M45 22v8H30" />
      </>
    ),
  }
  return (
    <svg className="sys__icon" viewBox="0 0 60 56" aria-hidden="true">
      {paths[i]}
    </svg>
  )
}
