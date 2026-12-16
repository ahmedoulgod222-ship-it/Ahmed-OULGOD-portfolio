import { FEATURED, OTHER_WORK, type FeaturedProject } from '@/content'
import SectionHead from './SectionHead'
import { ArrowUpRight } from './Icons'

function Feature({ p, index }: { p: FeaturedProject; index: number }) {
  return (
    <article className={`feature rv ${index % 2 ? 'feature--flip' : ''}`} aria-labelledby={`p-${index}`}>
      <a
        className="feature__media"
        href={p.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Visit ${p.name} (opens in a new tab)`}
        tabIndex={-1}
      >
        <div className="browser" aria-hidden="true">
          <div className="browser__bar">
            <span />
            <span />
            <span />
            <em className="mono">{p.host}</em>
          </div>
          <div className="browser__view">
            <img
              src={p.preview.large}
              srcSet={`${p.preview.small} 720w, ${p.preview.large} 1200w`}
              sizes="(max-width: 900px) 92vw, 640px"
              width={1200}
              height={650}
              alt=""
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </a>

      <div className="feature__body">
        <div className="feature__top">
          <span className="feature__num mono">{String(index + 1).padStart(2, '0')}</span>
          <span className="feature__type mono">{p.type}</span>
        </div>
        <img className="feature__logo" src={p.logo} alt={`${p.name} logo`} loading="lazy" decoding="async" />
        <h3 id={`p-${index}`} className="feature__name">
          {p.name}
        </h3>
        <p className="feature__desc">{p.description}</p>
        <ul className="feature__details">
          {p.details.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
        <a className="link-arrow" href={p.url} target="_blank" rel="noopener noreferrer">
          Visit {p.host}
          <ArrowUpRight size={15} />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </div>
    </article>
  )
}

export default function Work() {
  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <div className="wrap">
        <SectionHead
          index="03"
          label="Projects"
          id="work-title"
          title={<>Selected <em>work.</em></>}
          aside={<p>Real websites, live on the web — the projects where I learn the most.</p>}
        />

        <div className="features">
          {FEATURED.map((p, i) => (
            <Feature key={p.name} p={p} index={i} />
          ))}
        </div>

        <ul className="others" aria-label="Other work">
          {OTHER_WORK.map((o) => {
            const inner = (
              <>
                <span className="others__name">{o.name}</span>
                <span className="others__type mono">{o.type}</span>
                <span className="others__desc">{o.description}</span>
                <span className="others__go mono">
                  {o.url ? (
                    <>
                      View <ArrowUpRight size={14} />
                    </>
                  ) : (
                    'No public link'
                  )}
                </span>
              </>
            )
            return (
              <li key={o.name} className="rv">
                {o.url ? (
                  <a className="others__row" href={o.url} target="_blank" rel="noopener noreferrer">
                    {inner}
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                ) : (
                  <div className="others__row">{inner}</div>
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
