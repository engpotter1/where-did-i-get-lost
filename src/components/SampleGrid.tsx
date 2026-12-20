import { motion } from 'framer-motion'
import { PROBLEMS, SUBJECT_LABEL, type CuratedProblem } from '../data/problems'
import type { Lang, T } from '../i18n'
import Reveal from './Reveal'

export default function SampleGrid({
  lang,
  t,
  onOpen,
}: {
  lang: Lang
  t: T
  onOpen: (p: CuratedProblem) => void
}) {
  return (
    <section id="samples" className="scroll-mt-24">
      <Reveal>
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <span className="mono text-[9.5px] uppercase tracking-[0.22em] text-[#e8b566]/70">01 — library</span>
            <h2 className="font-display mt-2 text-2xl text-white sm:text-[28px]">{t('samples.title')}</h2>
            <p className="mt-1.5 max-w-xl text-[12.5px] text-white/45">{t('samples.sub')}</p>
          </div>
        </div>
      </Reveal>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {PROBLEMS.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.05}>
            <motion.button
              onClick={() => onOpen(p)}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25 }}
              className="focus-ring glass-soft group relative h-full w-full overflow-hidden rounded-2xl p-4 text-start transition hover:border-white/15"
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="mono rounded-full border border-white/10 px-2 py-0.5 text-[9px] uppercase tracking-[0.16em] text-white/45">
                  {SUBJECT_LABEL[p.subject][lang]}
                </span>
                <span className="mono text-[9px] text-white/30">
                  {p.steps.length} {t('samples.steps')}
                </span>
              </div>
              <h3 className="font-display text-[15px] leading-snug text-white/90">{lang === 'ar' ? p.titleAr : p.titleEn}</h3>
              <p className="mono mt-2 line-clamp-2 text-[11px] leading-relaxed text-white/45" dir="auto">
                {lang === 'ar' ? p.statementAr : p.statementEn}
              </p>
              <div className="mt-4 flex items-center gap-1.5 text-[10.5px] text-[#e8b566] opacity-0 transition group-hover:opacity-100">
                {t('samples.load')}
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </div>
            </motion.button>
          </Reveal>
        ))}

        <Reveal delay={0.3}>
          <div className="flex h-full flex-col justify-center gap-2 rounded-2xl border border-dashed border-white/12 p-5">
            <p className="text-[12px] leading-relaxed text-white/45">
              {lang === 'ar'
                ? 'عندك شابتر كامل؟ حط كل خطوة في سطر لوحدها والصقها — المحرك بيفصلها بنفسه.'
                : 'Have a whole chapter? Put each step on its own line and paste it — the engine splits it for you.'}
            </p>
            <a href="#start" className="text-[11px] text-[#e8b566]/90 underline-offset-4 hover:underline">
              {lang === 'ar' ? 'ابدأ بالصق' : 'Start pasting'}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
