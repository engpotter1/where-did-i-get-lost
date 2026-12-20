import type { ReactNode } from 'react'
import Reveal from './Reveal'

interface Props {
  index: string
  label: string
  title: string
  sub?: string
  aside?: ReactNode
}

export default function SectionHeading({ index, label, title, sub, aside }: Props) {
  return (
    <Reveal>
      <div className="mb-7">
        <div className="flex items-center gap-3">
          <span className="mono text-[10px] text-[#e8b566]/80">{index}</span>
          <span className="h-px w-8 bg-[#e8b566]/30" />
          <span className="section-label">{label}</span>
        </div>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-[clamp(21px,3.2vw,30px)] leading-tight text-white">{title}</h2>
            {sub && <p className="mt-1.5 max-w-xl text-[12.5px] leading-relaxed text-white/45">{sub}</p>}
          </div>
          {aside}
        </div>
      </div>
    </Reveal>
  )
}
