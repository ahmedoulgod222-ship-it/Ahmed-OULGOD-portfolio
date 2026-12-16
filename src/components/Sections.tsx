import { AREAS, EDUCATION, FACTS, JOURNEY, TOOLBOX } from '@/content'
import SectionHead from './SectionHead'

export function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="wrap">
        <SectionHead index="01" label="About" id="about-title" title={<>A beginner, <em>on purpose.</em></>} />

        <div className="about">
          <p className="about__statement rv">
            I’m finishing my Baccalaureate in 2026 and teaching myself how computers really work —{' '}
            <span className="muted">from the Linux shell to the web apps people use every day.</span>
          </p>

          <div className="about__body">
            <div className="prose rv">
              <p>
                I’m at the start of my journey, and I’m honest about it. Most of what I know comes from building
                things, breaking them, reading documentation and starting again.
              </p>
              <p>
                <strong>Cybersecurity</strong> is the direction that pulls me most: understanding how systems fail is
                the best way I’ve found to understand how they work. Alongside that I build websites for real
                businesses — which taught me that good software is as much about the people using it as the code
                behind it. It’s also why I care about <strong>digital marketing</strong>: how products get found,
                understood and trusted.
              </p>
            </div>

            <dl className="facts rv">
              {FACTS.map((f) => (
                <div key={f.k} className="facts__row">
                  <dt className="mono">{f.k}</dt>
                  <dd>{f.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Learning() {
  return (
    <section id="learning" className="section" aria-labelledby="learning-title">
      <div className="wrap">
        <SectionHead
          index="02"
          label="Skills & interests"
          id="learning-title"
          title={<>What I’m <em>learning.</em></>}
          aside={<p>Things I’m actively studying and practising — not things I claim to have mastered.</p>}
        />

        <ol className="areas">
          {AREAS.map((a, i) => (
            <li key={a.title} className="area rv">
              <span className="area__num mono">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="area__title">{a.title}</h3>
              <p className="area__text">{a.text}</p>
              <ul className="area__tags" aria-label={`${a.title} topics`}>
                {a.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <div className="toolbox rv">
          <p className="mono toolbox__label">Toolbox</p>
          <ul>
            {TOOLBOX.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export function Journey() {
  return (
    <section id="journey" className="section" aria-labelledby="journey-title">
      <div className="wrap">
        <SectionHead
          index="04"
          label="Learning journey"
          id="journey-title"
          title={<>One step <em>at a time.</em></>}
          aside={<p>No job titles to list yet — just the path so far, and where it’s heading.</p>}
        />

        <ol className="timeline">
          {JOURNEY.map((j, i) => (
            <li
              key={j.stage}
              className={`timeline__item rv ${i === JOURNEY.length - 2 ? 'is-now' : ''} ${
                i === JOURNEY.length - 1 ? 'is-next' : ''
              }`}
            >
              <span className="timeline__stage mono">{j.stage}</span>
              <span className="timeline__node" aria-hidden="true" />
              <div>
                <h3 className="timeline__title">{j.title}</h3>
                <p className="timeline__text">{j.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function Education() {
  return (
    <section id="education" className="section section--tight" aria-labelledby="education-title">
      <div className="wrap">
        <SectionHead index="05" label="Education" id="education-title" title={<>Education</>} />

        <ul className="edu">
          {EDUCATION.map((e) => (
            <li key={e.title} className="edu__item rv">
              <span className="edu__when mono">{e.when}</span>
              <div className="edu__main">
                <h3>{e.title}</h3>
                <p className="edu__where">{e.where}</p>
                <p className="edu__note">{e.note}</p>
              </div>
              <span className={`edu__status mono edu__status--${e.status.toLowerCase().replace(/\s/g, '-')}`}>
                {e.status}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
