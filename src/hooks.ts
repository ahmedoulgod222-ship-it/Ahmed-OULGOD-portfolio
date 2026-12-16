import { useEffect, useState, type RefObject } from 'react'

const REDUCED = '(prefers-reduced-motion: reduce)'

export function useReducedMotion() {
  const [reduced, setReduced] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia(REDUCED).matches : false,
  )
  useEffect(() => {
    const mq = window.matchMedia(REDUCED)
    const onChange = () => setReduced(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return reduced
}

/** Adds `is-in` to every `.rv` element once it scrolls into view. Re-runs when `key` changes (route). */
export function useReveal(key?: string) {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('.rv'))
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-in')
            io.unobserve(e.target)
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [key])
}

/**
 * Writes the element's scroll progress through the viewport to a CSS variable
 * (0 = its top enters at the bottom of the screen, 1 = its bottom passes `end` of the screen).
 */
export function useScrollProgress(ref: RefObject<HTMLElement | null>, name = '--p', end = 0.5) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia(REDUCED).matches) {
      el.style.setProperty(name, '1')
      return
    }
    let raf = 0
    const update = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      const total = r.height + vh * (1 - end)
      const p = Math.min(1, Math.max(0, (vh - r.top) / total))
      el.style.setProperty(name, p.toFixed(4))
    }
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
    }
  }, [ref, name, end])
}


export function useScrolled(offset = 24) {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > offset)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [offset])
  return scrolled
}

/** Types `text` one character at a time after `delay` ms. */
export function useTyped(text: string, delay: number, speed: number, enabled: boolean) {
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

