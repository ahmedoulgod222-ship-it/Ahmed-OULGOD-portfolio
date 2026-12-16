import { POSES, STAND, isPose, type PoseId } from './poses'

/*
 * The avatar's choreography, in one small rAF-driven state machine.
 *
 *  · Every page hero holds an empty "slot" ([data-av-anchor]). On load the
 *    avatar pops up there and introduces the page.
 *  · Scrolling past the hero, it hops down into a dock (bottom-left) and from
 *    there reacts to whatever section is in view ([data-av] / [data-av-say]).
 *  · Hovering marked content ([data-av-hover]) makes it point and comment;
 *    pages can fire reactions with  window.dispatchEvent(new CustomEvent('av:react', …)).
 *  · Pose changes are a squash → hop → swap mid-air → land; travel between
 *    pages is an arc. Springs carry position, size and lean, so nothing snaps.
 *
 * Only transforms and opacity are animated. The loop sleeps when everything
 * has settled, and the whole thing is skipped under prefers-reduced-motion
 * (pages show a still pose in the slot instead).
 */

export type Els = {
  root: HTMLElement
  body: HTMLElement
  hop: HTMLElement
  shadow: HTMLElement
  slots: [HTMLElement, HTMLElement]
  bubble: HTMLElement
  text: HTMLElement
}

type Spring = { x: number; v: number; t: number }
type Say = { text: string; key: string; until: number }
type Override = { pose: PoseId; say?: string; key: string; until: number; el?: HTMLElement }

/** Reference size: a standing pose is rendered BASE px tall, then scaled. */
const BASE = 360
const REDUCED = '(prefers-reduced-motion: reduce)'
const FINE = '(hover: hover) and (pointer: fine)'
const IDLE_MS = 9000

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const sp = (x: number): Spring => ({ x, v: 0, t: x })
function step(s: Spring, k: number, c: number, dt: number) {
  const a = k * (s.t - s.x) - c * s.v
  s.v += a * dt
  s.x += s.v * dt
}
const settled = (s: Spring, eps = 0.05) => Math.abs(s.t - s.x) < eps && Math.abs(s.v) < eps

const TAPS: { pose: PoseId; say: string }[] = [
  { pose: 'cheer', say: 'Hey!' },
  { pose: 'shush', say: 'Shh… compiling.' },
  { pose: 'glasses', say: 'Looking sharp.' },
  { pose: 'relax', say: 'Coffee break.' },
  { pose: 'thumbs', say: 'Back to work.' },
]

export class AvatarEngine {
  private e: Els
  private x = sp(0)
  private y = sp(0)
  private k = sp(0.4)
  private lean = sp(0)
  private stretch = sp(0)
  private raf = 0
  private last = 0
  private running = false
  private alive = true

  private anchor: HTMLElement | null = null
  private sections: HTMLElement[] = []
  private section: HTMLElement | null = null
  private te = 1 // 0 = in the hero slot, 1 = docked

  private pose: PoseId | null = null
  private active = 0
  private busy = false
  private pending: PoseId | null = null

  private say: Say | null = null
  private sayShownAt = new Map<string, number>()
  private bubbleW = 0
  private bubbleText = ''

  private hover: Override | null = null
  private reaction: Override | null = null
  private tapIndex = 0
  private greetAt = 0
  private hoverCheckAt = 0

  private px = -1
  private py = -1
  private lastScroll = 0
  private scrollV = 0
  private activeAt = performance.now()

  private frozenUntil = 0
  private travel: { d0: number } | null = null
  private entered = false
  private routed = false
  private mq = window.matchMedia(REDUCED)
  private fine = window.matchMedia(FINE)

  constructor(els: Els) {
    this.e = els
    this.lastScroll = window.scrollY
    window.addEventListener('scroll', this.onScroll, { passive: true })
    window.addEventListener('resize', this.wake, { passive: true })
    window.addEventListener('pointermove', this.onPointer, { passive: true })
    window.addEventListener('pointerover', this.onOver, { passive: true })
    window.addEventListener('pointerout', this.onOut, { passive: true })
    window.addEventListener('pointerdown', this.onDown, { passive: true })
    window.addEventListener('keydown', this.onKey, { passive: true })
    window.addEventListener('av:react', this.onReact as EventListener)
    this.mq.addEventListener('change', this.wake)
  }

  destroy() {
    this.alive = false
    cancelAnimationFrame(this.raf)
    window.removeEventListener('scroll', this.onScroll)
    window.removeEventListener('resize', this.wake)
    window.removeEventListener('pointermove', this.onPointer)
    window.removeEventListener('pointerover', this.onOver)
    window.removeEventListener('pointerout', this.onOut)
    window.removeEventListener('pointerdown', this.onDown)
    window.removeEventListener('keydown', this.onKey)
    window.removeEventListener('av:react', this.onReact as EventListener)
    this.mq.removeEventListener('change', this.wake)
  }

  /** Called after every route render: pick up the new page's slot and sections. */
  route(transition: boolean) {
    const first = !this.routed
    this.routed = true
    this.anchor = document.querySelector<HTMLElement>('main [data-av-anchor]')
    this.sections = [...document.querySelectorAll<HTMLElement>('[data-av]:not([data-av-anchor])')]
    this.section = null
    this.hover = null
    this.reaction = null
    this.say = null
    this.sayShownAt.clear()
    this.hideBubble()
    if (this.mq.matches) return

    const target = this.target()
    this.te = target.te
    if (this.te > 0.6) this.section = this.activeSection()
    if (first) {
      // Entrance: start small and low, then spring up into place.
      this.x = sp(target.x)
      this.y = sp(target.y + 90)
      this.k = sp(target.k * 0.55)
      this.y.t = target.y
      this.k.t = target.k
      const wanted = this.wantedPose()
      this.setPose(wanted, true)
      window.setTimeout(() => {
        if (!this.alive) return
        this.entered = true
        this.e.root.classList.add('is-in')
        this.wake()
        window.setTimeout(() => this.hop(), 260)
      }, this.anchor ? 650 : 900)
      this.preload()
      return
    }
    // Between pages: hold still while the page wipes, then arc over to the new spot.
    this.frozenUntil = performance.now() + (transition ? 720 : 0)
    this.wake()
  }

  // ───────────────────────── input ─────────────────────────
  private onScroll = () => {
    this.activeAt = performance.now()
    this.wake()
  }
  private onKey = () => {
    this.activeAt = performance.now()
    this.wake()
  }
  private onPointer = (ev: PointerEvent) => {
    this.px = ev.clientX
    this.py = ev.clientY
    this.activeAt = performance.now()
    this.wake()
  }
  private onOver = (ev: PointerEvent) => {
    if (!this.fine.matches) return
    const el = (ev.target as Element | null)?.closest?.<HTMLElement>('[data-av-hover]')
    if (!el || this.hover?.key === hoverKey(el)) return
    const pose = el.dataset.avHover
    if (!isPose(pose)) return
    this.hover = { pose, say: el.dataset.avHint, key: hoverKey(el), until: Infinity, el }
    this.wake()
  }
  private onOut = (ev: PointerEvent) => {
    if (!this.hover) return
    const from = (ev.target as Element | null)?.closest?.('[data-av-hover]')
    const to = (ev.relatedTarget as Element | null)?.closest?.('[data-av-hover]')
    if (from && from !== to) {
      this.hover.until = performance.now() + 350
      this.wake()
    }
  }
  private onDown = (ev: PointerEvent) => {
    // Tap the avatar for a reaction, without ever blocking the content under it.
    if ((ev.target as Element | null)?.closest?.('a,button,input,textarea,select,label,[role="button"]')) return
    const r = this.hitBox()
    if (!r || ev.clientX < r.l || ev.clientX > r.r || ev.clientY < r.t || ev.clientY > r.b) return
    const t = TAPS[this.tapIndex++ % TAPS.length]
    this.react(t.pose, t.say, 1900)
  }
  private onReact = (ev: CustomEvent<{ pose?: string; say?: string; ms?: number }>) => {
    const { pose, say, ms } = ev.detail ?? {}
    if (isPose(pose)) this.react(pose, say, ms ?? 1800)
  }

  private react(pose: PoseId, say: string | undefined, ms: number) {
    this.reaction = { pose, say, key: `r${performance.now()}`, until: performance.now() + ms }
    this.activeAt = performance.now()
    this.wake()
  }

  wake = () => {
    if (this.running || !this.alive) return
    this.running = true
    this.last = performance.now()
    this.raf = requestAnimationFrame(this.frame)
  }

  // ───────────────────────── geometry ─────────────────────────
  private dims() {
    const vw = window.innerWidth
    const vh = window.innerHeight
    const small = vw < 760
    const dockH = small ? 108 : clamp(vh * 0.2, 128, 172)
    return { vw, vh, small, dockH }
  }

  /** Where the avatar wants to be right now (feet point + scale), before springs. */
  private target() {
    const { vw, vh, small, dockH } = this.dims()
    const p = POSES[this.pose ?? 'thumbs']
    const dockK = dockH / BASE
    const pw = p.w * (BASE / STAND) * dockK
    // Some blocks (the footer) send him to the other corner, clear of their links.
    const dockRight = this.section?.dataset.avDock === 'right'
    const dockX = dockRight ? vw - (small ? 14 : 26) - pw * (1 - p.cx) : (small ? 14 : 26) + pw * p.cx
    const dockY = vh - (small ? 8 : 14)
    let te = 1
    let hx = dockX
    let hy = dockY
    let hk = dockK
    if (this.anchor) {
      const r = this.anchor.getBoundingClientRect()
      if (r.height > 0) {
        hx = r.left + r.width / 2
        hy = r.bottom
        hk = r.height / BASE
        const docBottom = r.bottom + window.scrollY
        const start = Math.max(0, docBottom - vh * 0.92)
        const range = Math.max(180, r.height * 0.9)
        te = ease(clamp((window.scrollY - start) / range, 0, 1))
      }
    }
    return { x: lerp(hx, dockX, te), y: lerp(hy, dockY, te), k: lerp(hk, dockK, te), te }
  }

  private hitBox() {
    const p = POSES[this.pose ?? 'thumbs']
    const k = this.k.x
    const w = p.w * (BASE / STAND) * k
    const h = p.h * (BASE / STAND) * k
    if (!this.entered) return null
    return { l: this.x.x - w * p.cx, r: this.x.x + w * (1 - p.cx), t: this.y.x - h, b: this.y.x }
  }

  // ───────────────────────── pose logic ─────────────────────────
  private activeSection() {
    const line = window.innerHeight * 0.6
    let found: HTMLElement | null = null
    for (const el of this.sections) {
      const r = el.getBoundingClientRect()
      if (r.top < line && r.bottom > line) found = el
    }
    return found
  }

  private wantedPose(): PoseId {
    const now = performance.now()
    if (this.reaction && now < this.reaction.until) return this.reaction.pose
    if (this.hover && now < this.hover.until) return this.hover.pose
    const docked = this.te > 0.6
    if (docked && now - this.activeAt > IDLE_MS) return 'relax'
    const src = docked ? this.section : this.anchor
    const fromEl = src?.dataset.av
    if (isPose(fromEl)) return fromEl
    const a = this.anchor?.dataset.av
    return isPose(a) ? a : 'thumbs'
  }

  private wantedSay(): { text: string; key: string; hold: boolean } | null {
    const now = performance.now()
    if (this.reaction && now < this.reaction.until)
      return this.reaction.say ? { text: this.reaction.say, key: this.reaction.key, hold: true } : null
    if (this.hover && now < this.hover.until)
      return this.hover.say ? { text: this.hover.say, key: this.hover.key, hold: true } : null
    const a = this.anchor?.dataset
    const say = a && ((this.dims().small && a.avSaySm) || a.avSay)
    if (this.te < 0.12 && say) return { text: say, key: `anchor:${say}`, hold: true }
    if (this.te > 0.85 && this.section?.dataset.avSay) {
      const key = `s:${this.sections.indexOf(this.section)}`
      return { text: this.section.dataset.avSay, key, hold: false }
    }
    return null
  }

  private setPose(id: PoseId, instant = false) {
    if (id === this.pose && !this.busy) return
    if (this.busy) {
      this.pending = id
      return
    }
    const p = POSES[id]
    const next = this.e.slots[1 - this.active]
    fillSlot(next, id)
    this.pose = id
    if (instant || this.mq.matches) {
      this.flip()
      return
    }
    this.busy = true
    const img = next.querySelector('img')
    const ready = img ? img.decode().catch(() => undefined) : Promise.resolve()
    ready.then(() => {
      if (!this.alive) return
      const dur = 540
      this.hop(dur)
      window.setTimeout(() => this.flip(), dur * 0.42)
      window.setTimeout(() => {
        this.busy = false
        const want = this.pending
        this.pending = null
        if (want && want !== this.pose) this.setPose(want)
      }, dur)
    })
    void p
  }

  private flip() {
    this.e.slots[this.active].classList.remove('is-on')
    this.active = 1 - this.active
    this.e.slots[this.active].classList.add('is-on')
  }

  private hop(dur = 560) {
    if (this.mq.matches) return
    this.e.hop.animate(
      [
        { transform: 'translateY(0) scale(1, 1)' },
        { transform: 'translateY(0) scale(1.07, 0.9)', offset: 0.18 },
        { transform: 'translateY(-26px) scale(0.95, 1.06)', offset: 0.44 },
        { transform: 'translateY(-30px) scale(1, 1)', offset: 0.55 },
        { transform: 'translateY(0) scale(1.06, 0.93)', offset: 0.82 },
        { transform: 'translateY(0) scale(1, 1)' },
      ],
      { duration: dur, easing: 'cubic-bezier(.33,.0,.25,1)' },
    )
    this.e.shadow.animate(
      [
        { transform: 'translateX(-50%) scale(1)' },
        { transform: 'translateX(-50%) scale(1.1)', offset: 0.18 },
        { transform: 'translateX(-50%) scale(0.62)', offset: 0.5 },
        { transform: 'translateX(-50%) scale(1.08)', offset: 0.82 },
        { transform: 'translateX(-50%) scale(1)' },
      ],
      { duration: dur, easing: 'ease-in-out' },
    )
  }

  // ───────────────────────── speech bubble ─────────────────────────
  private showBubble(text: string) {
    const { bubble, text: t } = this.e
    if (text !== this.bubbleText) {
      t.textContent = text
      this.bubbleText = text
      this.bubbleW = bubble.offsetWidth
      if (!this.mq.matches) {
        const n = Math.max(6, text.length)
        t.animate([{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], {
          duration: n * 34,
          easing: `steps(${n}, end)`,
          delay: 160,
          fill: 'backwards',
        })
      }
    }
    bubble.classList.add('is-on')
  }
  private hideBubble() {
    this.e.bubble.classList.remove('is-on')
    this.bubbleText = ''
  }

  private updateSay(now: number) {
    const w = this.wantedSay()
    const flying = this.te > 0.12 && this.te < 0.85
    if (!w || flying || !this.entered || this.travel) {
      if (this.say) {
        this.say = null
        this.hideBubble()
      }
      return
    }
    if (this.say?.key !== w.key) {
      // Section captions speak once, then stay quiet for a while.
      if (!w.hold) {
        const seen = this.sayShownAt.get(w.key)
        if (seen && now - seen < 25000) {
          if (this.say) this.hideBubble()
          this.say = null
          return
        }
        this.sayShownAt.set(w.key, now)
      }
      this.say = { text: w.text, key: w.key, until: w.hold ? Infinity : now + 3200 }
      this.showBubble(w.text)
    } else if (now > this.say.until) {
      this.hideBubble()
    }
  }

  private placeBubble() {
    const { bubble } = this.e
    if (!bubble.classList.contains('is-on')) return
    const p = POSES[this.pose ?? 'thumbs']
    const k = this.k.x
    const w = p.w * (BASE / STAND) * k
    const h = p.h * (BASE / STAND) * k
    const vw = window.innerWidth
    const docked = this.te > 0.5
    const a = this.anchor?.dataset
    const dockRight = this.section?.dataset.avDock === 'right'
    let side = docked ? (dockRight ? 'left' : 'right') : ((this.dims().small && a?.avSideSm) || a?.avSide || 'right')
    const low = side.endsWith('-low')
    if (low) side = side.replace('-low', '')
    const headY = this.y.x - h * (low ? 0.6 : 0.84)
    const bw = this.bubbleW || bubble.offsetWidth
    let bx: number
    let by = headY
    if (side === 'top') {
      bx = clamp(this.x.x - bw / 2, 8, vw - bw - 8)
      by = this.y.x - h - 10
    } else {
      const right = this.x.x + w * (1 - p.cx) * 0.55 + 6
      const left = this.x.x - w * p.cx * 0.55 - 6 - bw
      if (side === 'right' && right + bw > vw - 8) side = 'left'
      if (side === 'left' && left < 8) side = 'right'
      bx = side === 'right' ? right : left
    }
    bubble.dataset.side = low ? `${side}-low` : side
    bubble.style.transform = `translate3d(${bx.toFixed(1)}px, ${by.toFixed(1)}px, 0) translateY(-100%)`
  }

  // ───────────────────────── frame ─────────────────────────
  private frame = (now: number) => {
    if (!this.alive) return
    const dt = Math.min(0.05, (now - this.last) / 1000 || 0.016)
    this.last = now

    if (this.mq.matches) {
      this.running = false
      return
    }

    const sy = window.scrollY
    const v = (sy - this.lastScroll) / dt
    this.lastScroll = sy
    this.scrollV = lerp(this.scrollV, v, 0.18)

    const frozen = now < this.frozenUntil
    const tg = this.target()
    this.te = tg.te
    this.section = this.te > 0.6 ? this.activeSection() : null

    if (!frozen) {
      if (this.frozenUntil && !this.travel) {
        const d = Math.hypot(tg.x - this.x.x, tg.y - this.y.x)
        if (d > 120) this.travel = { d0: d }
        this.frozenUntil = 0
      }
      this.x.t = tg.x
      this.y.t = tg.y
      this.k.t = tg.k
    }

    // Lean toward the cursor; tilt a little with scroll speed and with travel.
    let lean = 0
    if (this.px >= 0 && this.fine.matches) lean += clamp((this.px - this.x.x) / (window.innerWidth * 0.5), -1, 1) * 4.5
    lean += clamp(this.scrollV / 900, -1, 1) * -3.5
    lean += clamp(this.x.v / 1400, -1, 1) * 7
    this.lean.t = lean
    this.stretch.t = clamp(Math.abs(this.y.v) / 2600, 0, 0.07)

    const stiff = this.travel ? 60 : 140
    const damp = this.travel ? 13 : 17
    step(this.x, stiff, damp, dt)
    step(this.y, stiff, damp, dt)
    step(this.k, stiff * 0.9, damp, dt)
    step(this.lean, 90, 12, dt)
    step(this.stretch, 160, 16, dt)

    // Arc while travelling between pages.
    let arc = 0
    if (this.travel) {
      const d = Math.hypot(this.x.t - this.x.x, this.y.t - this.y.x)
      const prog = clamp(1 - d / this.travel.d0, 0, 1)
      arc = Math.sin(prog * Math.PI) * Math.min(200, this.travel.d0 * 0.4)
      if (prog > 0.985 || d < 2) {
        this.travel = null
        this.hop()
      }
    }

    // Content can scroll out from under a still cursor without a pointerout: re-check now and then.
    if (this.hover?.el && this.hover.until === Infinity && now - this.hoverCheckAt > 180) {
      this.hoverCheckAt = now
      const under = this.px >= 0 ? document.elementFromPoint(this.px, this.py) : null
      if (!under || !this.hover.el.contains(under)) this.hover.until = now + 250
    }

    // Say hello when the cursor comes close (desktop), at most every 12s.
    if (this.fine.matches && this.entered && this.px >= 0 && now - this.greetAt > 12000) {
      const r = this.hitBox()
      if (r && this.px > r.l - 30 && this.px < r.r + 30 && this.py > r.t - 30 && this.py < r.b + 10) {
        this.greetAt = now
        this.react('cheer', 'Hey there!', 1600)
      }
    }

    // Pose + caption.
    if (this.entered && !frozen) {
      const want = this.wantedPose()
      if (want !== this.pose) this.setPose(want)
      this.updateSay(now)
    }

    // Render.
    const s = this.stretch.x
    this.e.root.style.transform = `translate3d(${this.x.x.toFixed(2)}px, ${(this.y.x - arc).toFixed(2)}px, 0)`
    this.e.body.style.transform = `scale(${(this.k.x * (1 - s * 0.6)).toFixed(4)}, ${(this.k.x * (1 + s)).toFixed(4)}) rotate(${this.lean.x.toFixed(2)}deg)`
    this.e.root.classList.toggle('is-docked', this.te > 0.6)
    this.e.root.classList.toggle('is-idle', this.pose === 'relax')
    this.placeBubble()

    const timed =
      (this.reaction && now < this.reaction.until + 100) ||
      (this.hover && this.hover.until !== Infinity && now < this.hover.until + 100) ||
      (this.say && this.say.until !== Infinity && now < this.say.until + 100) ||
      now - this.activeAt < IDLE_MS + 200
    const moving =
      frozen ||
      !!this.travel ||
      !settled(this.x) ||
      !settled(this.y) ||
      !settled(this.k, 0.001) ||
      !settled(this.lean, 0.02) ||
      Math.abs(this.scrollV) > 2
    if (moving || timed || this.busy) {
      this.raf = requestAnimationFrame(this.frame)
    } else {
      this.running = false
    }
  }

  private preload() {
    const run = () => {
      for (const id of Object.keys(POSES) as PoseId[]) {
        const img = new Image()
        img.decoding = 'async'
        img.src = POSES[id].src
      }
    }
    const w = window as Window & { requestIdleCallback?: (cb: () => void) => number }
    if (w.requestIdleCallback) w.requestIdleCallback(run)
    else window.setTimeout(run, 1200)
  }
}

function hoverKey(el: HTMLElement) {
  return `h:${el.dataset.avHint ?? ''}:${el.getAttribute('href') ?? el.textContent?.slice(0, 20)}`
}

/** Put a pose into a slot: positioned so the feet sit on the slot's origin. */
export function fillSlot(slot: HTMLElement, id: PoseId) {
  const p = POSES[id]
  const W = (p.w * BASE) / STAND
  const H = (p.h * BASE) / STAND
  slot.dataset.pose = id
  slot.style.width = `${W}px`
  slot.style.height = `${H}px`
  slot.style.left = `${-W * p.cx}px`
  const [body, head] = slot.querySelectorAll('img')
  body.src = p.src
  head.src = p.src
  if (p.head) {
    slot.classList.add('has-head')
    slot.style.setProperty('--neck', `${p.head.neck * 100}%`)
    slot.style.setProperty('--px', `${p.head.px * 100}%`)
  } else {
    slot.classList.remove('has-head')
  }
}
