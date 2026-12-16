import portrait688 from '@/assets/split-portrait-688.webp'
import portrait1376 from '@/assets/split-portrait-1376.webp'
import { ArrowDown } from './Icons'

// Low-opacity code fragments behind the photographic (right) half.
const CODE = [
  { t: '$ whoami', s: 1.05, o: 0.55 },
  { t: 'chmod 600 ~/.ssh/id_ed25519', s: 0.95, o: 0.4 },
  { t: 'objdump -d ./a.out', s: 1.6, o: 0.32 },
  { t: 'int main(void) {', s: 1.15, o: 0.45 },
  { t: 'nmap -sV 127.0.0.1', s: 2.1, o: 0.22 },
  { t: "grep -r 'TODO' src/", s: 0.95, o: 0.4 },
  { t: 'Linux', s: 2.6, o: 0.16 },
  { t: 'gdb ./binary', s: 1.3, o: 0.36 },
  { t: 'sudo ufw enable', s: 1.0, o: 0.42 },
]

export default function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <h1 id="hero-title" className="hero__name">
        <span className="dot" aria-hidden="true" />
        Ahmed Oulgod <span className="hero__name-meta">· Student at 1337 · Morocco</span>
      </h1>

      <div className="hero__stage">
        <div className="hero__side hero__side--left hero__in" style={{ ['--d' as string]: 1 }}>
          <p className="hero__word">developer</p>
          <p className="hero__desc">I build digital experiences and explore how technology works.</p>
          <a href="#work" className="hero__link">
            See my work <ArrowDown size={14} />
          </a>
        </div>

        <div className="hero__code" aria-hidden="true">
          {CODE.map((c) => (
            <span key={c.t} style={{ fontSize: `${c.s}em`, opacity: c.o }}>
              {c.t}
            </span>
          ))}
        </div>

        <figure className="hero__portrait hero__in" style={{ ['--d' as string]: 0 }}>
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

        <div className="hero__side hero__side--right hero__in" style={{ ['--d' as string]: 2 }}>
          <p className="hero__word hero__word--code">
            <span className="hero__bracket">&lt;</span>security <span className="hero__slash">/</span>
            <span className="hero__bracket">&gt;</span>
          </p>
          <p className="hero__desc">Exploring cybersecurity, Linux, reverse engineering and software development.</p>
          <a href="#learning" className="hero__link">
            What I’m learning <ArrowDown size={14} />
          </a>
        </div>
      </div>
    </section>
  )
}
