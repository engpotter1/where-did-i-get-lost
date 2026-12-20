import { motion } from 'framer-motion'
import type { Lang, T } from '../i18n'

const ROWS = [
  { n: '01', text: 'الدالة مركبة: خارج وداخل', state: 'ok' },
  { n: '02', text: 'dy/du = 5u⁴', state: 'ok' },
  { n: '03', text: 'dy/dx = 5u⁴ · 6x', state: 'gap' },
  { n: '04', text: '30x(3x² + 1)⁴', state: 'dim' },
]

export default function HeroVisual({ lang, t }: { lang: Lang; t: T }) {
  return (
    <div className="relative mx-auto w-full min-w-0 max-w-[430px] select-none pb-4 sm:pb-16">
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="relative"
      >
        <motion.div
          animate={{ y: [0, -7, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="glass relative rounded-[22px] p-5"
        >
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#e8b566]" />
              <span className="text-[11px] tracking-wide text-white/50">
                {lang === 'ar' ? 'مسألة · تفاضل' : 'Problem · Calculus'}
              </span>
            </div>
            <span className="mono rounded-full border border-white/10 px-2 py-0.5 text-[9px] text-white/40">
              {t('analyze.engineLocal')}
            </span>
          </div>

          <div className="space-y-1.5">
            {ROWS.map((row, i) => {
              const gap = row.state === 'gap'
              return (
                <motion.div
                  key={row.n}
                  initial={{ opacity: 0, x: lang === 'ar' ? 14 : -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + i * 0.12, duration: 0.6 }}
                  className={[
                    'flex items-center gap-3 rounded-xl border px-3 py-2.5',
                    gap ? 'border-[#f97362]/40 bg-[#f97362]/[0.07]' : 'border-white/[0.06] bg-white/[0.02]',
                    row.state === 'dim' ? 'opacity-45' : '',
                  ].join(' ')}
                >
                  <span
                    className={[
                      'mono grid h-6 w-6 shrink-0 place-items-center rounded-md text-[10px]',
                      gap ? 'bg-[#f97362]/20 text-[#f97362]' : 'bg-white/[0.06] text-white/50',
                    ].join(' ')}
                  >
                    {row.n}
                  </span>
                  <span className="mono min-w-0 flex-1 truncate text-[11.5px] text-white/75" dir="auto">
                    {row.text}
                  </span>
                  <span
                    className={[
                      'grid h-4 w-4 shrink-0 place-items-center rounded-full text-[8px]',
                      gap
                        ? 'bg-[#f97362] text-black'
                        : row.state === 'ok'
                        ? 'bg-[#6ee7b7]/20 text-[#6ee7b7]'
                        : 'bg-white/10 text-white/40',
                    ].join(' ')}
                  >
                    {gap ? '?' : row.state === 'ok' ? '✓' : '·'}
                  </span>
                </motion.div>
              )
            })}
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3">
            <span className="text-[10px] text-white/35">
              {lang === 'ar' ? '٤ خطوات · سؤال لكل خطوة' : '4 steps · one question each'}
            </span>
            <span className="text-[10px] text-[#f97362]">{lang === 'ar' ? 'نقطة ضعف واحدة' : 'one gap'}</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18, rotate: lang === 'ar' ? -7 : 7 }}
          animate={{ opacity: 1, y: 0, rotate: lang === 'ar' ? -3.5 : 3.5 }}
          transition={{ delay: 1.35, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="paper relative mx-auto mt-4 w-[210px] p-3.5 sm:absolute sm:-bottom-6 sm:mx-0 sm:mt-0 sm:start-[-14px]"
        >
          <p className="hand text-[14.5px] leading-[1.55] text-[#4a3a26]">
            {lang === 'ar'
              ? 'هنا بالظبط اللي وقفت عنده — والباقي كان هيطلع لوحده.'
              : 'Right here is where you stopped. The rest follows from this.'}
          </p>
          <p className="mono mt-1 text-[8px] uppercase tracking-[0.18em] text-[#9a7b4d]">
            {lang === 'ar' ? 'هامش · الخطوة ٣' : 'margin · step 03'}
          </p>
        </motion.div>
      </motion.div>
    </div>
  )
}
