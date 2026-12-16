import type { ReactNode } from 'react'

type Props = { index: string; label: string; title: ReactNode; id: string; aside?: ReactNode }

export default function SectionHead({ index, label, title, id, aside }: Props) {
  return (
    <div className="shead">
      <p className="shead__label mono rv">
        <span className="shead__index">{index}</span>
        <span className="shead__rule" aria-hidden="true" />
        {label}
      </p>
      <div className="shead__row">
        <h2 id={id} className="shead__title rv">
          {title}
        </h2>
        {aside && <div className="shead__aside rv">{aside}</div>}
      </div>
    </div>
  )
}
