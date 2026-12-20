import type { T } from '../i18n'
import Reveal from './Reveal'

const ITEMS = [
  { n: '01', title: 'how.s1t', body: 'how.s1d' },
  { n: '02', title: 'how.s2t', body: 'how.s2d' },
  { n: '03', title: 'how.s3t', body: 'how.s3d' },
  { n: '04', title: 'how.s4t', body: 'how.s4d' },
]

export default function HowItWorks({ t }: { t: T }) {
  return (
    <section id="how" className="scroll-mt-24">
      <Reveal>
        <div className="mb-6">
          <span className="mono text-[9.5px] uppercase tracking-[0.22em] text-[#e8b566]/70">02 — method</span>
          <h2 className="font-display mt-2 text-2xl text-white sm:text-[28px]">{t('how.title')}</h2>
          <p className="mt-1.5 text-[12.5px] text-white/45">{t('how.sub')}</p>
        </div>
      </Reveal>

      <div className="relative grid gap-3 sm:grid-cols-2">
        {ITEMS.map((item, i) => (
          <Reveal key={item.n} delay={i * 0.07}>
            <div className="glass-soft relative h-full overflow-hidden rounded-2xl p-5">
              <div className="flex items-start gap-4">
                <span className="mono text-[26px] leading-none text-white/[0.13]">{item.n}</span>
                <div>
                  <h3 className="font-display text-[15px] text-white/90">{t(item.title)}</h3>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-white/45">{t(item.body)}</p>
                </div>
              </div>
              <div className="pointer-events-none absolute inset-x-5 bottom-0 h-px bg-gradient-to-r from-transparent via-[#e8b566]/25 to-transparent" />
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
