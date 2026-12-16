import { useRef, type CSSProperties } from 'react'
import { Kicker, NextPage, Split } from '@/components/ui'
import { AREAS, JOURNEY } from '@/content'
import { useReducedMotion, useScrollProgress, useTyped } from '@/hooks'
import terminal from '@/assets/art/terminal.webp'
import floppy from '@/assets/art/floppy.webp'
import { AvatarSlot } from '@/avatar/Avatar'
import Gdg from '@/components/Gdg'

function Path() {
  const ref = useRef<HTMLDivElement>(null)
  useScrollProgress(ref, '--p', 0.45)
  return (
    <div ref={ref} className="path">
      <svg className="path__line" viewBox="0 0 40 1000" preserveAspectRatio="none" aria-hidden="true">
        <path className="path__ghost" d="M20 0 C 36 120, 4 240, 20 360 S 36 600, 20 720 S 4 900, 20 1000" />
        <path className="path__ink" pathLength={1} d="M20 0 C 36 120, 4 240, 20 360 S 36 600, 20 720 S 4 900, 20 1000" />
      </svg>
      <ol className="path__list" aria-label="Journey">
      {JOURNEY.map((j, i) => {
        const now = i === JOURNEY.length - 1
        return (
          <li key={j.stage} className={`stop rv ${now ? 'stop--now' : ''}`} style={{ '--i': i } as CSSProperties}>
            <span className="stop__dot" aria-hidden="true" />
            <p className="stop__stage">
              <span aria-hidden="true">[{String(i + 1).padStart(2, '0')}]</span> {j.stage}
              {now && <span className="stop__cursor" aria-hidden="true" />}
            </p>
            <h3 className="stop__title">{j.title}</h3>
            <p className="stop__text">{j.text}</p>
          </li>
        )
      })}
      </ol>
    </div>
  )
}

export default function Journey() {
  const reduced = useReducedMotion()
  const cmd = useTyped('cat ./path.log', 350, 55, !reduced)
  return (
    <>
      <section className="jr-hero" aria-labelledby="page-title">
        <div className="wrap jr-hero__grid">
          <p className="jr-hero__prompt" aria-hidden="true">
            <span className="term-user">ahmed@1337</span>
            <span className="term-dim">:</span>
            <span className="term-path">~/journey</span>
            <span className="term-dim">$</span> {cmd}
            <span className="jr-hero__caret" />
          </p>
          <h1 id="page-title" tabIndex={-1} className="jr-hero__title">
            <span className="disp">
              <Split text="One step" start={500} />
            </span>
            <span className="serif-i">
              <Split text="at a time." start={720} />
            </span>
          </h1>
          <p className="jr-hero__lede rv">The path so far, step by step — and where it’s heading.</p>
          <img className="jr-hero__terminal" src={terminal} alt="" decoding="async" />
          <img className="jr-hero__floppy" src={floppy} alt="" decoding="async" />
          <AvatarSlot className="av-slot--journey" pose="read" say="Reading the log…" side="right" />
        </div>
      </section>

      <section className="route" aria-label="The path so far" data-av="think" data-av-say="One step at a time.">
        <div className="wrap">
          <Kicker n="03">The path so far</Kicker>
          <Path />
        </div>
      </section>

      <Gdg />

      <section className="syllabus" aria-labelledby="syllabus-title" data-av="laptop" data-av-say="What I’m working on.">
        <div className="wrap">
          <div className="syllabus__head">
            <Kicker n="→">Focus areas</Kicker>
            <h2 id="syllabus-title" className="syllabus__title rv">
              Where I’m <em>going deeper.</em>
            </h2>
            <p className="syllabus__aside rv">
              The areas I actively work and practise in today.
            </p>
          </div>
          <ol className="syllabus__list">
            {AREAS.map((a, i) => (
              <li key={a.title} className="topic rv" style={{ '--i': i } as CSSProperties}>
                <span className="topic__n">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="topic__title">{a.title}</h3>
                <p className="topic__text">{a.text}</p>
                <ul className="topic__tags" aria-label={`${a.title} topics`}>
                  {a.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <NextPage to="/contact" label="Contact" note="Chapter 04" say="Let’s talk →" title={<>Let’s <em>talk</em></>} />
    </>
  )
}
