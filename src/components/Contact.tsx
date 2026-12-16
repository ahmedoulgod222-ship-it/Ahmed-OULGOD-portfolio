import { useState } from 'react'
import { LINKS } from '@/content'
import SectionHead from './SectionHead'
import { ArrowUpRight, CheckIcon, CopyIcon, GithubIcon, LinkedInIcon, MailIcon } from './Icons'

export function Contact() {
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

  const channels = [
    { label: 'GitHub', handle: 'ahmedoulgod222-ship-it', href: LINKS.github, icon: <GithubIcon size={18} /> },
    { label: 'LinkedIn', handle: 'ahmed-oulgod', href: LINKS.linkedin, icon: <LinkedInIcon size={17} /> },
  ]

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="wrap">
        <SectionHead index="06" label="Contact" id="contact-title" title={<>Let’s <em>talk.</em></>} />

        <div className="contact__grid">
          <p className="contact__lede rv">
            Open to learning opportunities, collaborations and website projects. If you have a question, an idea or
            some advice for someone starting out — I’d love to hear it.
          </p>

          <div className="contact__card rv">
            <p className="mono contact__k">Email</p>
            <div className="contact__email">
              <a href={`mailto:${LINKS.email}`}>
                <MailIcon size={20} />
                {LINKS.email}
              </a>
              <button type="button" className="icon-btn" onClick={copy} aria-label="Copy email address">
                {copied ? <CheckIcon /> : <CopyIcon />}
              </button>
            </div>
            <p className="sr-only" role="status" aria-live="polite">
              {copied ? 'Email address copied to clipboard' : ''}
            </p>
            {copied && (
              <p className="contact__toast mono" aria-hidden="true">
                Copied to clipboard
              </p>
            )}

            <ul className="channels">
              {channels.map((c) => (
                <li key={c.label}>
                  <a href={c.href} target="_blank" rel="noopener noreferrer">
                    <span className="channels__icon">{c.icon}</span>
                    <span className="channels__label">{c.label}</span>
                    <span className="channels__handle mono">{c.handle}</span>
                    <ArrowUpRight size={15} />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <p className="footer__name">
          Ahmed Oulgod <span className="muted">© {new Date().getFullYear()}</span>
        </p>
        <p className="mono footer__motto">Build · Learn · Improve · Repeat</p>
        <nav aria-label="Social" className="footer__links">
          <a href={LINKS.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={`mailto:${LINKS.email}`}>Email</a>
          <a href="#top" className="footer__top">
            Back to top <ArrowUpRight size={13} />
          </a>
        </nav>
      </div>
    </footer>
  )
}
