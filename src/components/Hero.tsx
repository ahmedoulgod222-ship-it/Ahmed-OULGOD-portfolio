import { useEffect, useRef, useState, type CSSProperties } from 'react'
import portrait688 from '@/assets/split-portrait-688.webp'
import portrait1376 from '@/assets/split-portrait-1376.webp'
import inkburst from '@/assets/hero/art-inkburst.webp'
import eye from '@/assets/hero/art-eye.webp'
import zap from '@/assets/hero/doodle-zap.webp'
import rays from '@/assets/hero/doodle-rays.webp'
import swirls from '@/assets/hero/doodle-swirls.webp'
import sparkle from '@/assets/hero/doodle-sparkle.webp'
import cloud from '@/assets/hero/doodle-cloud.webp'
import puff from '@/assets/hero/doodle-puff.webp'
import shards from '@/assets/hero/doodle-shards.webp'
import crown from '@/assets/hero/doodle-crown.webp'
import bulb from '@/assets/hero/dev-bulb.webp'
import coder from '@/assets/hero/dev-coder.webp'
import brain from '@/assets/hero/dev-brain.webp'
import symbols from '@/assets/hero/dev-symbols.webp'
import monitor from '@/assets/hero/dev-monitor.webp'
import penguin from '@/assets/hero/dev-penguin.webp'
import padlock from '@/assets/hero/dev-padlock.webp'
import cat from '@/assets/hero/dev-cat.webp'
import { useReducedMotion } from '@/hooks'

/*
 * DESIGNER × DEVELOPER hero.
 * Left world: the supplied ink illustrations and doodles around the painted half.
 * Right world: the supplied tech drawings (brain/circuit, bulb, coder, cat) and
 * the hand-drawn developer set (symbols, monitor, penguin, padlock), plus a
 * terminal prompt and code lines around the photographic half.
 * Each layer has a parallax depth (px); positions live in index.css (.l-<id>).
 */

type Layer = { id: string; src: string; depth: number; tint?: 'ink' | 'orange' | 'red' | 'teal' }

const DESIGN_LAYERS: Layer[] = [
  { id: 'inkburst', src: inkburst, depth: 8 },
  { id: 'eye', src: eye, depth: 22 },
  { id: 'zap', src: zap, depth: 30, tint: 'orange' },
  { id: 'rays', src: rays, depth: 18, tint: 'ink' },
  { id: 'sparkle', src: sparkle, depth: 26, tint: 'red' },
  { id: 'swirls', src: swirls, depth: 34, tint: 'teal' },
  { id: 'cloud', src: cloud, depth: 12, tint: 'ink' },
  { id: 'puff', src: puff, depth: 20, tint: 'orange' },
  { id: 'shards', src: shards, depth: 28, tint: 'red' },
  { id: 'crown', src: crown, depth: 16, tint: 'teal' },
]

const DEV_LAYERS: Layer[] = [
  { id: 'brain', src: brain, depth: 8 },
  { id: 'symbols', src: symbols, depth: 30 },
  { id: 'monitor', src: monitor, depth: 20 },
  { id: 'bulb', src: bulb, depth: 16 },
  { id: 'penguin', src: penguin, depth: 26 },
  { id: 'padlock', src: padlock, depth: 22 },
  { id: 'coder', src: coder, depth: 10 },
  { id: 'cat', src: cat, depth: 18 },
]

const CODE = [
  '$ whoami',
  'chmod 600 ~/.ssh/id_ed25519',
  'objdump -d ./a.out',
  'int main(void) {',
  'nmap -sV 127.0.0.1',
  "grep -r 'TODO' src/",
  'gdb ./binary',
  'sudo ufw enable',
]

/** Types `text` one character at a time after `delay` ms. */
function useTyped(text: string, delay: number, speed: number, enabled: boolean) {
  const [n, setN] = useState(enabled ? 0 : text.length)
  useEffect(() => {
    if (!enabled) {
      setN(text.length)
      return
    }
    setN(0)
    let i = 0
    let timer = window.setTimeout(function tick() {
      i += 1
      setN(i)
      if (i < text.length) timer = window.setTimeout(tick, speed + Math.random() * speed * 0.6)
    }, delay)
    return () => window.clearTimeout(timer)
  }, [text, delay, speed, enabled])
  return text.slice(0, n)
}

function ArtLayer({ layer, side }: { layer: Layer; side: 'design' | 'dev' }) {
  const style = { '--depth': layer.depth } as CSSProperties
  return (
    <div className={`layer layer--${side} l-${layer.id}`} style={style}>
      {layer.tint ? (
        <span
          className={`layer__art layer__art--mask tint-${layer.tint}`}
          style={{ WebkitMaskImage: `url(${layer.src})`, maskImage: `url(${layer.src})` }}
        />
      ) : (
        <img className="layer__art" src={layer.src} alt="" loading="lazy" decoding="async" draggable={false} />
      )}
    </div>
  )
}

const DESIGNER = 'designer'

export default function Hero() {
  const reduced = useReducedMotion()
  const heroRef = useRef<HTMLElement>(null)
  const typedCmd = useTyped('whoami --role', 500, 45, !reduced)
  const typedRole = useTyped('developer', 1250, 85, !reduced)
  const [focus, setFocus] = useState<'none' | 'design' | 'dev'>('none')

  // Pointer parallax + side focus (fine pointers only), scroll depth, off-screen pause.
  useEffect(() => {
    const hero = heroRef.current
    if (!hero || reduced) return
    let raf = 0
    let mx = 0
    let my = 0
    let sy = 0
    const apply = () => {
      raf = 0
      hero.style.setProperty('--mx', mx.toFixed(3))
      hero.style.setProperty('--my', my.toFixed(3))
      hero.style.setProperty('--sy', sy.toFixed(3))
    }
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(apply)
    }
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const onMove = (e: PointerEvent) => {
      const r = hero.getBoundingClientRect()
      mx = ((e.clientX - r.left) / r.width) * 2 - 1
      my = ((e.clientY - r.top) / r.height) * 2 - 1
      setFocus(Math.abs(mx) < 0.06 ? 'none' : mx < 0 ? 'design' : 'dev')
      queue()
    }
    const onLeave = () => {
      mx = 0
      my = 0
      setFocus('none')
      queue()
    }
    const onScroll = () => {
      const r = hero.getBoundingClientRect()
      sy = Math.min(1, Math.max(0, -r.top / r.height))
      queue()
    }
    if (fine) {
      hero.addEventListener('pointermove', onMove)
      hero.addEventListener('pointerleave', onLeave)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    const io = new IntersectionObserver(([e]) => hero.classList.toggle('is-offscreen', !e.isIntersecting))
    io.observe(hero)
    return () => {
      cancelAnimationFrame(raf)
      hero.removeEventListener('pointermove', onMove)
      hero.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('scroll', onScroll)
      io.disconnect()
    }
  }, [reduced])

  return (
    <section id="top" ref={heroRef} className="hero" data-focus={focus} aria-labelledby="hero-title">
      <h1 id="hero-title" className="hero__name">
        <span className="dot" aria-hidden="true" />
        Ahmed Oulgod <span className="hero__name-meta">· Student at 1337 · Morocco</span>
      </h1>

      {/* background worlds */}
      <div className="world world--design" aria-hidden="true">
        {DESIGN_LAYERS.map((l) => (
          <ArtLayer key={l.id} layer={l} side="design" />
        ))}
      </div>
      <div className="world world--dev" aria-hidden="true">
        <div className="dev-grid" />
        {DEV_LAYERS.map((l) => (
          <ArtLayer key={l.id} layer={l} side="dev" />
        ))}
        <div className="dev-code">
          {CODE.map((c, i) => (
            <span key={c} style={{ '--i': i } as CSSProperties}>
              {c}
            </span>
          ))}
        </div>
      </div>

      {/* portrait */}
      <figure className="hero__portrait">
        <span className="hero__seam" aria-hidden="true" />
        <img
          src={portrait1376}
          srcSet={`${portrait688} 688w, ${portrait1376} 1376w`}
          sizes="(max-width: 640px) 100vw, (max-width: 1023px) 92vw, 900px"
          width={688}
          height={553}
          alt="Portrait of Ahmed Oulgod split down the middle: a hand-painted interpretation on the left, the real photograph on the right"
          fetchPriority="high"
          decoding="async"
        />
      </figure>

      {/* headings */}
      <div className="hero__side hero__side--design">
        <p className="designer" aria-label={DESIGNER}>
          {DESIGNER.split('').map((ch, i) => (
            <span key={i} aria-hidden="true" style={{ '--i': i } as CSSProperties}>
              {ch}
            </span>
          ))}
          <svg className="designer__underline" viewBox="0 0 300 24" aria-hidden="true" preserveAspectRatio="none">
            <path pathLength={1} d="M4 16 C 60 6, 120 20, 180 11 S 270 6, 296 12" />
          </svg>
        </p>
        <p className="hero__desc">I build digital experiences and explore how technology works.</p>
        <a href="#work" className="hero__link hero__link--hand">
          see my work ↓
        </a>
      </div>

      <div className="hero__side hero__side--dev">
        <p className="term-prompt" aria-hidden="true">
          <span className="term-user">ahmed@1337</span>
          <span className="term-dim">:</span>
          <span className="term-path">~</span>
          <span className="term-dim">$</span> {typedCmd}
        </p>
        <p className="developer" aria-label="developer">
          <span className="developer__chev" aria-hidden="true">
            &gt;
          </span>
          <span aria-hidden="true">{typedRole}</span>
          <span className="developer__cursor" aria-hidden="true" />
        </p>
        <p className="hero__desc">Exploring cybersecurity, Linux, reverse engineering and software development.</p>
        <a href="#learning" className="hero__link hero__link--term">
          <span className="term-dim">$</span> cd ./learning
        </a>
      </div>
    </section>
  )
}
