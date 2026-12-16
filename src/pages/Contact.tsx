import { useState, type CSSProperties } from 'react'
import { ArrowUpRight, CheckIcon, CopyIcon, GithubIcon, LinkedInIcon, MailIcon } from '@/components/Icons'
import { Kicker, NextPage, Split } from '@/components/ui'
import { LINKS } from '@/content'
import keyboard from '@/assets/art/keyboard.webp'
import cat from '@/assets/hero/dev-cat.webp'

const RING = 'STUDENT AT 1337 · BASED IN MOROCCO · OPEN TO LEARN · '

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(LINKS.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${LINKS.email}`
    }
  }
  const [user, domain] = LINKS.email.split('@')

  const channels = [
    { label: 'Email', handle: LINKS.email, href: `mailto:${LINKS.email}`, icon: <MailIcon size={22} />, external: false },
    { label: 'GitHub', handle: 'ahmedoulgod222-ship-it', href: LINKS.github, icon: <GithubIcon size={22} />, external: true },
    { label: 'LinkedIn', handle: 'ahmed-oulgod', href: LINKS.linkedin, icon: <LinkedInIcon size={21} />, external: true },
  ]

  return (
    <>
      <section className="ct-hero" aria-labelledby="page-title">
        <div className="wrap ct-hero__grid">
          <Kicker n="04">Contact</Kicker>
          <h1 id="page-title" tabIndex={-1} className="ct-hero__title">
            <span className="disp">
              <Split text="Let’s" />
            </span>
            <span className="hand ct-hero__talk">
              <Split text="talk." start={240} />
            </span>
          </h1>
          <p className="ct-hero__lede rv">
            Open to learning opportunities, collaborations and website projects. If you have a question, an idea or some
            advice for someone starting out — I’d love to hear it.
          </p>
          <img className="ct-hero__keys" src={keyboard} alt="" decoding="async" />

          <div className="postmark" aria-hidden="true">
            <svg viewBox="0 0 200 200">
              <defs>
                <path id="ring" d="M100 100 m-74 0 a74 74 0 1 1 148 0 a74 74 0 1 1 -148 0" />
              </defs>
              <circle cx="100" cy="100" r="92" />
              <circle cx="100" cy="100" r="56" />
              <text>
                <textPath href="#ring">{RING}</textPath>
              </text>
            </svg>
            <img src={cat} alt="" loading="lazy" decoding="async" />
          </div>
        </div>
      </section>

      <section className="ct-main" aria-label="Ways to reach me">
        <div className="wrap">
          <div className="mail rv">
            <p className="mail__k">Write to</p>
            <a className="mail__addr" href={`mailto:${LINKS.email}`}>
              <span>{user}</span>
              <span className="mail__at">@</span>
              <span>{domain}</span>
            </a>
            <button type="button" className="mail__copy" onClick={copy} aria-label="Copy email address">
              {copied ? <CheckIcon /> : <CopyIcon />}
              <span aria-hidden="true">{copied ? 'Copied' : 'Copy'}</span>
            </button>
            <p className="sr-only" role="status" aria-live="polite">
              {copied ? 'Email address copied to clipboard' : ''}
            </p>
          </div>

          <ul className="channels">
            {channels.map((c, i) => (
              <li key={c.label} className="rv" style={{ '--i': i } as CSSProperties}>
                <a href={c.href} {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                  <span className="channels__icon">{c.icon}</span>
                  <span className="channels__label">{c.label}</span>
                  <span className="channels__handle">{c.handle}</span>
                  <span className="channels__go" aria-hidden="true">
                    <ArrowUpRight size={22} />
                  </span>
                  {c.external && <span className="sr-only">(opens in a new tab)</span>}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <NextPage to="/" label="Home" note="Back to the start" title={<>Designer <em>×</em> developer</>} />
    </>
  )
}
