import type { CSSProperties } from 'react'
import { Kicker, NextPage, Scribble, Split } from '@/components/ui'
import { EDUCATION, FACTS, TOOLBOX } from '@/content'
import penguin from '@/assets/hero/dev-penguin.webp'
import eye from '@/assets/hero/art-eye.webp'
import { AvatarSlot } from '@/avatar/Avatar'
import Systems from '@/components/Systems'

export default function About() {
  const [current, ...rest] = EDUCATION
  return (
    <>
      {/* Profile spread */}
      <section className="ab-hero" aria-labelledby="page-title">
        <div className="wrap ab-hero__grid">
          <Kicker n="01">About</Kicker>
          <h1 id="page-title" tabIndex={-1} className="ab-hero__title">
            <span className="disp">
              <Split text="Software developer," />
            </span>
            <span className="serif-i">
              <Split text="security-minded." start={260} />
            </span>
          </h1>
          <p className="hand ab-hero__note" aria-hidden="true">
            shell first, always
            <svg viewBox="0 0 80 60">
              <path d="M6 8 C 30 6, 56 18, 66 46 M54 40 l12 8 4 -14" />
            </svg>
          </p>
          <img className="ab-hero__eye" src={eye} alt="" decoding="async" />
          <AvatarSlot className="av-slot--about" pose="glasses" say="Here’s my file →" side="left" sayShort="My file ↓" sideSmall="top" />

          <aside className="idcard" aria-label="Quick facts">
            <div className="idcard__head">
              <span>ID · Developer file</span>
              <span>1337 · 42</span>
            </div>
            <dl>
              {FACTS.map((f) => (
                <div key={f.k}>
                  <dt>{f.k}</dt>
                  <dd>{f.v}</dd>
                </div>
              ))}
            </dl>
            <img className="idcard__pet" src={penguin} alt="" loading="lazy" decoding="async" />
            <span className="idcard__stamp" aria-hidden="true">
              Dev
            </span>
          </aside>
        </div>
      </section>

      {/* The story, editorial */}
      <section className="story" aria-labelledby="story-title" data-av="think" data-av-say="How could this break?">
        <div className="wrap story__grid">
          <div className="story__side">
            <Kicker>The story</Kicker>
            <h2 id="story-title" className="story__title rv">
              Understanding how computers <em>really work.</em>
            </h2>
          </div>
          <div className="story__body">
            <p className="story__lead rv">
              I’m a software developer at 1337, working across the whole stack of how computers work — from the Linux
              shell to the web apps people use every day.
            </p>
            <div className="story__cols rv">
              <p>
                At 1337 there are no lectures — what I know comes from building things, breaking them, reading
                documentation and reviewing each other’s work. It’s a habit I bring to every project: understand it
                properly, then build it right.
              </p>
              <p>
                <strong>Cybersecurity</strong> is the direction that pulls me most: understanding how systems fail is the
                best way I’ve found to understand how they work. Alongside that I build websites for real businesses —
                which taught me that good software is as much about the people using it as the code behind it. It’s also
                why I care about <strong>digital marketing</strong>: how products get found, understood and trusted.
              </p>
            </div>
            <blockquote className="pull rv">
              <p>
                “How could this <span className="pull__mark">break?<Scribble color="var(--red)" /></span>”
              </p>
              <footer>— the question I now ask of every system</footer>
            </blockquote>
          </div>
        </div>
      </section>

      <Systems />

      {/* Education */}
      <section className="edu" aria-labelledby="edu-title" data-av="read" data-av-say="Studying at 1337.">
        <div className="wrap">
          <Kicker n="03">Education</Kicker>
          <h2 id="edu-title" className="sr-only">
            Education
          </h2>
          <div className="edu__feature rv">
            <p className="edu__big" aria-hidden="true">
              1337
            </p>
            <div className="edu__info">
              <p className="edu__status">
                <span className="live-dot" aria-hidden="true" />
                {current.status} · {current.when}
              </p>
              <h3>{current.title}</h3>
              <p className="edu__where">{current.where}</p>
              <p className="edu__note">{current.note}</p>
            </div>
          </div>
          {rest.map((e) => (
            <div key={e.title} className="edu__row rv">
              <span className="edu__when">{e.when}</span>
              <h3>{e.title}</h3>
              <p>
                {e.where}. {e.note}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Toolbox as typography */}
      <section className="tools" aria-labelledby="tools-title" data-av="laptop" data-av-say="My everyday toolkit.">
        <div className="wrap">
          <Kicker n="04">Toolbox</Kicker>
          <h2 id="tools-title" className="tools__title rv">
            Tools I <em>work with</em>
          </h2>
          <ul className="tools__list rv">
            {TOOLBOX.map((t, i) => (
              <li key={t} style={{ '--i': i } as CSSProperties}>
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <NextPage to="/work" label="Work" note="Chapter 02" say="Now, the work." title={<>Selected <em>work</em></>} />
    </>
  )
}
