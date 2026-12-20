import { motion } from 'framer-motion'
import type { Lang, T } from '../i18n'
import { skillOf, type Analysis } from '../engine/analyze'
import { SUBJECT_LABEL, type Subject } from '../data/problems'
import { DOMAIN_LABEL } from '../engine/analyze'

interface Props {
  analysis: Analysis
  lang: Lang
  t: T
  onStart: () => void
  onBack: () => void
}

export default function AnalyzeView({ analysis, lang, t, onStart, onBack }: Props) {
  const subjectLabel =
    analysis.subject === 'general' ? (lang === 'ar' ? 'عام' : 'General') : SUBJECT_LABEL[analysis.subject as Subject][lang]

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto max-w-3xl"
    >
      <button onClick={onBack} className="focus-ring mb-6 flex items-center gap-2 text-[12px] text-white/45 hover:text-white">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M19 12H5M11 18l-6-6 6-6" />
        </svg>
        {t('analyze.back')}
      </button>

      <div className="mb-6 flex flex-wrap items-center gap-2">
        <span className="mono rounded-full border border-white/10 px-2.5 py-1 text-[9.5px] uppercase tracking-[0.16em] text-white/45">
          {subjectLabel}
        </span>
        <span className="mono rounded-full border border-[#e8b566]/25 bg-[#e8b566]/[0.07] px-2.5 py-1 text-[9.5px] text-[#e8b566]">
          {analysis.engine === 'ai' ? t('analyze.engineAi') : t('analyze.engineLocal')}
        </span>
        <span className="mono rounded-full border border-white/10 px-2.5 py-1 text-[9.5px] text-white/45">
          {analysis.steps.length} {t('samples.steps')}
        </span>
        {analysis.source && <span className="text-[10.5px] text-white/30">{analysis.source}</span>}
      </div>

      <h1 className="font-display text-[clamp(22px,4vw,32px)] leading-tight text-white">{analysis.title}</h1>
      {analysis.statement && analysis.statement !== analysis.title && (
        <p className="mono mt-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3 text-[12px] leading-relaxed text-white/55" dir="auto">
          {analysis.statement}
        </p>
      )}

      {analysis.warnings.length > 0 && (
        <div className="mt-4 space-y-2">
          {analysis.warnings.map((w) => (
            <p key={w} className="rounded-lg border border-[#e8b566]/20 bg-[#e8b566]/[0.06] px-3 py-2 text-[11.5px] text-[#f5d7a3]">
              {t(w)}
            </p>
          ))}
        </div>
      )}

      <div className="mt-7 space-y-2">
        {analysis.steps.map((step, i) => {
          const skill = skillOf(step)
          const unsure = step.confidence < 0.34
          return (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, x: lang === 'ar' ? 16 : -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.05 * i, duration: 0.45 }}
              className="glass-soft flex items-start gap-3 rounded-xl p-3.5"
            >
              <span className="mono mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-md bg-white/[0.05] text-[10px] text-white/45">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="min-w-0 flex-1">
                <p className="mono whitespace-pre-wrap text-[12.5px] leading-relaxed text-white/80" dir="auto">
                  {step.text}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-white/10 px-2 py-0.5 text-[9.5px] text-white/45">
                    {DOMAIN_LABEL[skill.domain][lang]} · {lang === 'ar' ? skill.titleAr : skill.titleEn}
                  </span>
                  {unsure && (
                    <span className="rounded-full border border-[#f97362]/25 px-2 py-0.5 text-[9.5px] text-[#f97362]/80">
                      {t('analyze.lowConf')} ؟
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      <div className="sticky bottom-5 mt-8">
        <button
          onClick={onStart}
          disabled={analysis.steps.length === 0}
          className="focus-ring btn-gold flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-sm font-semibold shadow-2xl"
        >
          {t('analyze.start')}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>
      </div>
    </motion.div>
  )
}
