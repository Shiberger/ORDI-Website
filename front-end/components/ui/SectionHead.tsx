import type { ReactNode } from 'react'

type Props = {
  title: ReactNode
  right?: ReactNode
}

export function SectionHead({ title, right }: Props) {
  return (
    <header className="ordi-secthead">
      <h2 className="ordi-display-lg">{title}</h2>
      {right && <div className="ordi-secthead__right">{right}</div>}
    </header>
  )
}
