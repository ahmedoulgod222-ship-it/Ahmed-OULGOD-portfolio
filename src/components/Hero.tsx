import { useEffect, useState } from 'react'
import portrait480 from '@/assets/portrait-480.webp'
import portrait960 from '@/assets/portrait-960.webp'
import { EXPLORING } from '@/content'
import { useReducedMotion } from '@/hooks'
import { ArrowDown } from './Icons'

/** Types and deletes each topic in turn. Static list when motion is reduced. */
function Exploring() {
  const reduced = useReducedMotion()
  const [i, setI] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (reduced) return
    const word = EXPLORING[i]
    let delay = deleting ? 34 : 70
    if (!deleting && text === word) delay = 1800
    if (deleting && text === '') delay = 300
    const t = window.setTimeout(() => {
      if (!deleting && text === word) setDeleting(true)
      else if (deleting && text === '') {
        setDeleting(false)
        setI((v) => (v + 1) % EXPLORING.length)
      } else setText(word.slice(0, text.length + (deleting ? -1 : 1)))
    }, delay)
    return () => window.clearTimeout(t)
  }, [text, deleting, i, reduced])

  return (
    <p className="hero__exploring">
      <span className="hero__prompt" aria-hidden="true">
        $
      </span>{' '}
      currently exploring{' '}
      {reduced ? (
        <span className="hero__word">{EXPLORING.join(' · ')}</span>
      ) : (
        <>
          <span className="sr-only">{EXPLORING.join(', ')}</span>
          <span className="hero__word" aria-hidden="true">
            {text}
            <span className="caret" />
          </span>
        </>
      )}
    </p>
  )
}

export default function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="wrap hero__grid">
        <div className="hero__copy">
          <p className="eyebrow hero__in" style={{ ['--d' as string]: 0 }}>
            <span className="dot" aria-hidden="true" />
            Bac 2026 · Morocco · Learning in public
          </p>

          <h1 id="hero-title" className="hero__title hero__in" style={{ ['--d' as string]: 1 }}>
            Ahmed
            <br />
            Oulgod
          </h1>

          <p className="hero__lede hero__in" style={{ ['--d' as string]: 2 }}>
            Learning how systems work
            <br />
            <em>— and how they break.</em>
          </p>

          <p className="hero__intro hero__in" style={{ ['--d' as string]: 3 }}>
            I’m a beginner developer finishing my Baccalaureate, teaching myself Linux, cybersecurity and
            reverse engineering — and building real websites along the way.
          </p>

          <div className="hero__ctas hero__in" style={{ ['--d' as string]: 4 }}>
            <a href="#work" className="btn btn--solid">
              See my work
              <ArrowDown size={16} />
            </a>
            <a href="#contact" className="btn btn--ghost">
              Get in touch
            </a>
          </div>

          <div className="hero__in" style={{ ['--d' as string]: 5 }}>
            <Exploring />
          </div>
        </div>

        <figure className="hero__figure hero__in" style={{ ['--d' as string]: 2 }}>
          <div className="frame">
            <span className="frame__tick frame__tick--tl" aria-hidden="true" />
            <span className="frame__tick frame__tick--tr" aria-hidden="true" />
            <span className="frame__tick frame__tick--bl" aria-hidden="true" />
            <span className="frame__tick frame__tick--br" aria-hidden="true" />
            <img
              src={portrait960}
              srcSet={`${portrait480} 480w, ${portrait960} 960w`}
              sizes="(max-width: 900px) 80vw, 420px"
              width={960}
              height={1200}
              alt="Portrait of Ahmed Oulgod"
              fetchPriority="high"
              decoding="async"
            />
          </div>
          <figcaption className="mono">
            <span>fig. 01</span>
            <span>Ahmed Oulgod — 2026</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
