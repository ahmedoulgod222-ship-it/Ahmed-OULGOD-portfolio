import { useRef, type CSSProperties } from 'react'
import { ArrowUpRight } from '@/components/Icons'
import { Kicker, NextPage, Split } from '@/components/ui'
import { FEATURED, OTHER_WORK, slug, type FeaturedProject } from '@/content'
import { useScrollProgress } from '@/hooks'
import motherboard from '@/assets/art/motherboard.webp'
import { AvatarSlot } from '@/avatar/Avatar'

/** What the avatar says next to each case. Facts only, from the project data. */
const SAY: Record<string, string> = {
  aboyaacar: 'A real car-rental platform.',
  'papla-industrie': 'Built for an industrial business.',
}

function Case({ p, i }: { p: FeaturedProject; i: number }) {
  const mediaRef = useRef<HTMLDivElement>(null)
  useScrollProgress(mediaRef, '--p', 0.2)
  const id = slug(p.name)
  return (
    <article id={id} className={`case case--${i % 2 ? 'b' : 'a'}`}
      data-av="point"
      data-av-say={SAY[id]} aria-labelledby={`${id}-title`}>
      <header className="case__head">
        <span className="case__n rv" aria-hidden="true">
          {String(i + 1).padStart(2, '0')}
        </span>
        <p className="case__type rv">{p.type}</p>
        <h2 id={`${id}-title`} className="case__name rv">
          {p.name}
        </h2>
      </header>

      <div ref={mediaRef} className="case__media">
        <a href={p.url} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true" className="case__frame">
          <span className="case__bar">
            <i />
            <i />
            <i />
            <em>{p.host}</em>
          </span>
          <span className="case__view">
            <img
              src={p.preview.large}
              srcSet={`${p.preview.small} 720w, ${p.preview.large} 1200w`}
              sizes="(max-width: 900px) 94vw, 62vw"
              width={1200}
              height={650}
              alt=""
              loading="lazy"
              decoding="async"
            />
          </span>
        </a>
      </div>

      <div className="case__body">
        <img className="case__logo rv" src={p.logo} alt={`${p.name} logo`} loading="lazy" decoding="async" />
        <p className="case__desc rv">{p.description}</p>
        <dl className="spec rv">
          <div>
            <dt>Type</dt>
            <dd>{p.type}</dd>
          </div>
          {p.details.map((d, k) => (
            <div key={d}>
              <dt>{k === 0 ? 'Focus' : 'Notes'}</dt>
              <dd>{d}</dd>
            </div>
          ))}
          <div>
            <dt>Live at</dt>
            <dd>{p.host}</dd>
          </div>
        </dl>
        <a className="case__visit rv" data-av-hover="point" data-av-hint="Go on, open it ↗" href={p.url} target="_blank" rel="noopener noreferrer">
          <span>Visit {p.host}</span>
          <ArrowUpRight size={18} />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </div>
    </article>
  )
}

export default function Work() {
  return (
    <>
      <section className="wk-hero" aria-labelledby="page-title">
        <div className="wrap wk-hero__grid">
          <Kicker n="02">Work</Kicker>
          <h1 id="page-title" tabIndex={-1} className="wk-hero__title">
            <span className="disp">
              <Split text="Selected" />
            </span>
            <span className="serif-i">
              <Split text="work" start={180} />
              <sup className="wk-hero__count">({String(FEATURED.length).padStart(2, '0')})</sup>
            </span>
          </h1>
          <p className="wk-hero__lede rv">Real websites, live on the web — built for real businesses and the people who use them.</p>
          <ol className="wk-hero__index rv" aria-label="Projects on this page">
            {FEATURED.map((p, i) => (
              <li key={p.name}>
                <a href={`#${slug(p.name)}`}>
                  <span>{String(i + 1).padStart(2, '0')}</span> {p.name}
                </a>
              </li>
            ))}
          </ol>
          <img className="wk-hero__art" src={motherboard} alt="" decoding="async" />
          <AvatarSlot className="av-slot--work" pose="laptop" say="Here’s what I’ve built." side="right" sideSmall="left-low" />
        </div>
      </section>

      <div className="cases">
        {FEATURED.map((p, i) => (
          <Case key={p.name} p={p} i={i} />
        ))}
      </div>

      <section className="also" aria-labelledby="also-title" data-av="glasses" data-av-say="…and this very site.">
        <div className="wrap">
          <Kicker>Also</Kicker>
          <h2 id="also-title" className="sr-only">
            Other work
          </h2>
          <ul>
            {OTHER_WORK.map((o, i) => (
              <li key={o.name} className="rv" style={{ '--i': i } as CSSProperties}>
                {o.url ? (
                  <a className="also__row" href={o.url} target="_blank" rel="noopener noreferrer">
                    <span className="also__name">{o.name}</span>
                    <span className="also__type">{o.type}</span>
                    <span className="also__desc">{o.description}</span>
                    <span className="also__go">
                      Source <ArrowUpRight size={14} />
                    </span>
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                ) : (
                  <div className="also__row">
                    <span className="also__name">{o.name}</span>
                    <span className="also__type">{o.type}</span>
                    <span className="also__desc">{o.description}</span>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <NextPage to="/journey" label="Journey" note="Chapter 03" say="How I got here →" title={<>One step <em>at a time</em></>} />
    </>
  )
}
