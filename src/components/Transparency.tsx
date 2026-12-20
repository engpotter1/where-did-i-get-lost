import type { T } from '../i18n'
import Reveal from './Reveal'

export default function Transparency({ t }: { t: T }) {
  const items = ['honesty.local', 'honesty.curated', 'honesty.ai', 'honesty.privacy']

  return (
    <section>
      <Reveal>
        <div className="relative overflow-hidden rounded-[26px] border border-white/[0.07] bg-[#080b14]/60 p-6 sm:p-8">
          <div className="pointer-events-none absolute -start-24 -top-24 h-64 w-64 rounded-full bg-[#6ee7b7]/[0.05] blur-3xl" />
          <div className="mb-6 flex items-center gap-3">
            <span className="grid h-8 w-8 place-items-center rounded-full border border-[#6ee7b7]/30 text-[#6ee7b7]">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </span>
            <div>
              <span className="mono text-[9.5px] uppercase tracking-[0.22em] text-white/30">03 — disclosure</span>
              <h2 className="font-display text-xl text-white">{t('honesty.title')}</h2>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {items.map((key) => (
              <div key={key} className="rounded-xl border border-white/[0.05] bg-white/[0.015] p-4">
                <p className="text-[12.5px] leading-relaxed text-white/55">{t(key)}</p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  )
}
