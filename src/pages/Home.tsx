import { useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import Hero from '@/components/Hero'
import { Kicker, NextPage } from '@/components/ui'
import { FEATURED, slug } from '@/content'
import { useScrollProgress } from '@/hooks'
import { Link } from '@/router'
import penguin from '@/assets/hero/dev-penguin.webp'
import monitor from '@/assets/hero/dev-monitor.webp'
import floppy from '@/assets/art/floppy.webp'
import keyboard from '@/assets/art/keyboard.webp'

const CHAPTERS = [
  { n: '01', to: '/about', title: 'About', note: 'Who is behind the split portrait', art: penguin },
  { n: '02', to: '/work', title: 'Work', note: 'Two real websites, live on the web', art: monitor },
  { n: '03', to: '/journey', title: 'Journey', note: 'From the Linux shell to 1337', art: floppy },
  { n: '04', to: '/contact', title: 'Contact', note: 'Questions, ideas, projects', art: keyboard },
]

const STATEMENT =
  'I’m a software developer who wants to know how computers really work — from the Linux shell to the web apps people use every day.'

/** Table of contents; on fine pointers a drawing for each chapter follows the cursor. */
function Contents() {
  const listRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(-1)
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const el = listRef.current
    if (!el || e.pointerType !== 'mouse') return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--fx', `${e.clientX - r.left}px`)
    el.style.setProperty('--fy', `${e.clientY - r.top}px`)
  }
  return (
    <section className="toc" aria-labelledby="toc-title" data-av="think" data-av-say="Where shall we start?">
      <div className="wrap">
        <Kicker n="00">Contents</Kicker>
        <h2 id="toc-title" className="toc__title rv">
          A portfolio in <em>four chapters.</em>
        </h2>
        <div
          ref={listRef}
          className={`toc__stage ${active >= 0 ? 'is-hover' : ''}`}
          onPointerMove={move}
          onPointerLeave={() => setActive(-1)}
        >
        <ol className="toc__list">
          {CHAPTERS.map((c, i) => (
            <li key={c.to} className="rv" style={{ '--i': i } as CSSProperties}>
              <Link
                to={c.to}
                className={`chapter ${active === i ? 'is-active' : ''}`}
                onPointerEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(-1)}
              >
                <span className="chapter__n">{c.n}</span>
                <span className="chapter__title">{c.title}</span>
                <span className="chapter__note">{c.note}</span>
                <img className="chapter__thumb" src={c.art} alt="" loading="lazy" decoding="async" />
                <span className="chapter__arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ol>
          <div className="toc__float" aria-hidden="true">
            {CHAPTERS.map((c, i) => (
              <img key={c.to} src={c.art} alt="" className={active === i ? 'is-on' : ''} loading="lazy" decoding="async" />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/** A statement whose words ink in as it scrolls through the screen. */
function Statement() {
  const ref = useRef<HTMLElement>(null)
  useScrollProgress(ref, '--p', 0.35)
  const words = STATEMENT.split(' ')
  return (
    <section ref={ref} className="statement" aria-label="In short" data-av="glasses" data-av-say="That’s the whole idea." style={{ '--n': words.length } as CSSProperties}>
      <div className="wrap">
        <p className="statement__text">
          <span className="sr-only">{STATEMENT}</span>
          <span aria-hidden="true">
            {words.map((w, i) => (
              <span key={i} className="statement__w" style={{ '--i': i } as CSSProperties}>
                {w}{' '}
              </span>
            ))}
          </span>
        </p>
        <p className="statement__hand rv" aria-hidden="true">
          build it · break it · fix it
        </p>
      </div>
    </section>
  )
}

function LiveWork() {
  return (
    <section className="live" aria-labelledby="live-title" data-av="point" data-av-say="These are live. Take a look!">
      <div className="wrap">
        <div className="live__head">
          <Kicker n="✦">Live on the web</Kicker>
          <h2 id="live-title" className="live__title rv">
            Selected <em>work</em>
          </h2>
        </div>
        <ul className="live__list">
          {FEATURED.map((p, i) => (
            <li key={p.name} className="rv" style={{ '--i': i } as CSSProperties}>
              <Link to={`/work#${slug(p.name)}`} className="live__row" data-av-hover="point" data-av-hint="Open the case study →">
                <span className="live__n">0{i + 1}</span>
                <span className="live__name">{p.name}</span>
                <span className="live__type">{p.type}</span>
                <span className="live__peek" aria-hidden="true">
                  {/* Not lazy: the peek is clipped to zero area until hover, so a lazy
                      image would never load in advance and the first hover would show
                      an empty frame. Low priority keeps it behind the visible content. */}
                  <img src={p.preview.small} alt="" decoding="async" fetchPriority="low" width={720} height={390} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Contents />
      <Statement />
      <LiveWork />
      <NextPage to="/about" label="About" note="Chapter 01" say="Want the full story?" title={<>Who’s <em>behind it?</em></>} />
    </>
  )
}
