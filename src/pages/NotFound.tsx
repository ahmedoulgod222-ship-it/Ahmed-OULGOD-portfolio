import { Link, ROUTES, useRouter } from '@/router'
import { AvatarSlot } from '@/avatar/Avatar'

export default function NotFound() {
  const { path } = useRouter()
  return (
    <section className="nf" aria-labelledby="page-title">
      <div className="wrap">
        <p className="nf__term" aria-hidden="true">
          <span className="term-user">ahmed@1337</span>
          <span className="term-dim">:</span>
          <span className="term-path">~</span>
          <span className="term-dim">$</span> cd {path}
          <br />
          <span className="nf__err">bash: cd: {path}: No such file or directory</span>
        </p>
        <p className="nf__big" aria-hidden="true">
          404
        </p>
        <h1 id="page-title" tabIndex={-1} className="nf__title">
          This page <em>doesn’t exist.</em>
        </h1>
        <AvatarSlot className="av-slot--nf" pose="shush" say="Shh… nobody saw this." side="left" />
        <ul className="nf__links">
          {ROUTES.map((r) => (
            <li key={r.id}>
              <Link to={r.path}>
                <span>$ cd</span> {r.path === '/' ? '~' : `.${r.path}`}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
