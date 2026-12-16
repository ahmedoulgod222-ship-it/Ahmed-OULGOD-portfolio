import { useEffect, useRef } from 'react'
import { useRouter } from '@/router'
import { AvatarEngine } from './engine'
import { POSES, STAND, type PoseId } from './poses'

/**
 * The travelling avatar. One instance lives outside <main>, so it survives
 * page changes and can walk from one page to the next. Purely decorative:
 * everything it says is a flourish on content that is already on the page.
 */
export default function Avatar() {
  const { path } = useRouter()
  const root = useRef<HTMLDivElement>(null)
  const body = useRef<HTMLDivElement>(null)
  const hop = useRef<HTMLDivElement>(null)
  const shadow = useRef<HTMLDivElement>(null)
  const a = useRef<HTMLDivElement>(null)
  const b = useRef<HTMLDivElement>(null)
  const bubble = useRef<HTMLDivElement>(null)
  const text = useRef<HTMLSpanElement>(null)
  const engine = useRef<AvatarEngine | null>(null)

  useEffect(() => {
    engine.current = new AvatarEngine({
      root: root.current!,
      body: body.current!,
      hop: hop.current!,
      shadow: shadow.current!,
      slots: [a.current!, b.current!],
      bubble: bubble.current!,
      text: text.current!,
    })
    return () => {
      engine.current?.destroy()
      engine.current = null
    }
  }, [])

  useEffect(() => {
    const vt = 'startViewTransition' in document
    // Wait a frame so the new page (and its slot) is laid out.
    const id = requestAnimationFrame(() => engine.current?.route(vt))
    return () => cancelAnimationFrame(id)
  }, [path])

  return (
    <>
    <div ref={root} className="av" aria-hidden="true">
      <div ref={body} className="av__body">
        <div ref={shadow} className="av__shadow" />
        <div ref={hop} className="av__hop">
          <div className="av__sway">
            <div className="av__idle">
              <Slot ref={a} />
              <Slot ref={b} />
            </div>
          </div>
        </div>
      </div>
    </div>
    <div ref={bubble} className="av__bubble" aria-hidden="true">
      <span ref={text} className="av__text" />
    </div>
    </>
  )
}

function Slot({ ref }: { ref: React.Ref<HTMLDivElement> }) {
  return (
    <div ref={ref} className="av__pose">
      <img className="av__img" alt="" draggable={false} decoding="async" />
      <img className="av__head" alt="" draggable={false} decoding="async" />
    </div>
  )
}

type Side = 'left' | 'right' | 'top' | 'left-low' | 'right-low'

/**
 * The avatar's place in a page hero. Empty for the travelling avatar to
 * measure; under reduced motion it shows a still pose and its caption instead.
 */
export function AvatarSlot({
  pose,
  say,
  side = 'right',
  sayShort,
  sideSmall,
  className = '',
}: {
  pose: PoseId
  say?: string
  side?: Side
  /** Shorter caption and bubble side for phones. */
  sayShort?: string
  sideSmall?: Side
  className?: string
}) {
  const p = POSES[pose]
  return (
    <div
      className={`av-slot ${className}`}
      data-av-anchor=""
      data-av={pose}
      data-av-say={say}
      data-av-side={side}
      data-av-say-sm={sayShort}
      data-av-side-sm={sideSmall}
      aria-hidden="true"
    >
      <div className="av-slot__still" style={{ '--cx': p.cx } as React.CSSProperties}>
        <img src={p.src} width={p.w} height={p.h} alt="" loading="lazy" decoding="async" style={{ height: `${(p.h / STAND) * 100}%` }} />
        {say && <span className="av-slot__say">{say}</span>}
      </div>
    </div>
  )
}
