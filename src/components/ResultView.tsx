import { useState } from 'react'
import { motion } from 'framer-motion'
import type { Lang, T } from '../i18n'
import { exerciseFor, marginFor, skillOf, type Analysis } from '../engine/analyze'
import type { AnswerRecord } from './QuizView'
import MarginNote from './MarginNote'
import ExerciseCard from './ExerciseCard'

interface Props {
  analysis: Analysis
  answers: AnswerRecord[]
  lang: Lang
  t: T
  onRetry: () => void
  onNew: () => void
  onGraded: (skillId: string, gotIt: boolean) => void
}

export default function ResultView({ analysis, answers, lang, t, onRetry, onNew, onGraded }: Props) {
  const [copied, setCopied] = useState(false)
  const firstWrong = answers.find((a) => !a.correct)
  const weakIndex = firstWrong ? analysis.steps.findIndex((s) => s.id === firstWrong.stepId) : -1
  const weakStep = weakIndex >= 0 ? analysis.steps[weakIndex] : null
  const skill = weakStep ? skillOf(weakStep) : null
  const margin = weakStep ? marginFor(weakStep, lang) : null
  const exercise = weakStep ? exerciseFor(weakStep, lang) : null

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto max-w-5xl"
    >
      {weakStep && skill && margin && exercise ? (
        <>
          <motion.div
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="glass relative overflow-hidden rounded-[26px] p-6 sm:p-8"
          >
            <div className="pointer-events-none absolute -end-20 -top-20 h-64 w-64 rounded-full bg-[#f97362]/[0.09] blur-3xl" />
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#f97362]" />
              <span className="mono text-[9.5px] uppercase tracking-[0.24em] text-[#f97362]">{t('result.weakness')}</span>
            </div>
            <h1 className="font-display mt-3 text-[clamp(24px,4.4vw,38px)] leading-tight text-white">
              {lang === 'ar' ? skill.titleAr : skill.titleEn}
            </h1>
            <p className="mt-2 max-w-xl text-[12.5px] leading-relaxed text-white/50">
              {lang === 'ar' ? skill.whyAr : skill.whyEn}
            </p>

            <div className="mt-5 flex overflow-hidden rounded-xl border border-white/[0.08] bg-black/40">
              <div className="mono flex w-9 shrink-0 items-start justify-center border-e border-white/[0.06] py-3.5 text-[10.5px] text-[#f97362]/70">
                {String(weakIndex + 1).padStart(2, '0')}
              </div>
              <div className="mono flex-1 whitespace-pre-wrap p-3.5 text-[12.5px] leading-relaxed text-white/80" dir="auto">
                {weakStep.text}
              </div>
            </div>
          </motion.div>

          <div className="mt-6 grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
            <div className="mx-auto w-full max-w-[560px] lg:mx-0">
              <MarginNote note={margin} lang={lang} t={t} stepLabel={`${t('misc.step')} ${weakIndex + 1}`} />
            </div>
            <div className="space-y-4">
              <ExerciseCard
                lang={lang}
                t={t}
                q={exercise.q}
                a={exercise.a}
                hint={exercise.hint}
                onGraded={(got) => onGraded(skill.id, got)}
              />
            </div>
          </div>

          {weakIndex + 1 < analysis.steps.length && (
            <div className="mt-5 flex flex-wrap items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] px-4 py-3">
              <span className="mono text-[9.5px] uppercase tracking-[0.2em] text-white/30">{t('result.nextSkill')}</span>
              <span className="text-[12px] text-white/70">
                {lang === 'ar' ? skillOf(analysis.steps[weakIndex + 1]).titleAr : skillOf(analysis.steps[weakIndex + 1]).titleEn}
              </span>
              <span className="text-[10.5px] text-white/30">{t('result.nextSkillHint')}</span>
            </div>
          )}

          <div className="glass-soft mt-5 rounded-2xl p-4 sm:p-5">
            <h4 className="mb-3 text-[12px] font-medium text-white/70">{t('result.map')}</h4>
            <div className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
              {analysis.steps.map((s, i) => {
                const a = answers.find((x) => x.stepId === s.id)
                const state = a ? (a.correct ? 'ok' : 'bad') : 'skip'
                return (
                  <div key={s.id} className="flex items-center gap-2.5">
                    <span
                      className={[
                        'mono grid h-5 w-5 shrink-0 place-items-center rounded text-[9px]',
                        state === 'ok' ? 'bg-[#6ee7b7]/15 text-[#6ee7b7]' : '',
                        state === 'bad' ? 'bg-[#f97362]/15 text-[#f97362]' : '',
                        state === 'skip' ? 'bg-white/[0.04] text-white/25' : '',
                      ].join(' ')}
                    >
                      {state === 'ok' ? '✓' : state === 'bad' ? '✕' : '–'}
                    </span>
                    <span className={`mono truncate text-[10.5px] ${state === 'skip' ? 'text-white/25' : 'text-white/55'}`} dir="auto">
                      {String(i + 1).padStart(2, '0')} · {s.text}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-2">
            <button onClick={onRetry} className="focus-ring btn-ghost rounded-full px-5 py-2.5 text-[12.5px]">
              {t('result.again')}
            </button>
            <button onClick={onNew} className="focus-ring btn-gold rounded-full px-5 py-2.5 text-[12.5px] font-semibold">
              {t('result.newProblem')}
            </button>
            <button
              onClick={async () => {
                const summary = [
                  `Where Did I Get Lost? — ${analysis.title}`,
                  `${t('result.weakness')}: ${lang === 'ar' ? skill.titleAr : skill.titleEn}`,
                  `${t('result.step')}: ${weakStep.text}`,
                  '',
                  ...margin.lesson.map((l) => `- ${l}`),
                  '',
                  `${t('exercise.answer')}: ${exercise.a}`,
                ].join('\n')
                try {
                  await navigator.clipboard.writeText(summary)
                  setCopied(true)
                  window.setTimeout(() => setCopied(false), 2200)
                } catch {
                  setCopied(false)
                }
              }}
              className="focus-ring btn-ghost rounded-full px-4 py-2.5 text-[12px]"
            >
              {copied ? t('result.copied') : t('result.copy')}
            </button>
            <span className="text-[10.5px] text-white/25">{t('result.saved')}</span>
          </div>
        </>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.985 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="glass glow-mint rounded-[26px] p-8 text-center"
        >
          <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full border border-[#6ee7b7]/35 bg-[#6ee7b7]/10 text-[#6ee7b7]">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 6 9 17l-5-5" />
            </svg>
          </div>
          <h1 className="font-display text-2xl text-white">{t('result.perfectTitle')}</h1>
          <p className="mx-auto mt-2 max-w-md text-[13px] leading-relaxed text-white/55">{t('result.perfectBody')}</p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            <button onClick={onRetry} className="focus-ring btn-ghost rounded-full px-5 py-2.5 text-[12.5px]">
              {t('result.again')}
            </button>
            <button onClick={onNew} className="focus-ring btn-gold rounded-full px-5 py-2.5 text-[12.5px] font-semibold">
              {t('result.newProblem')}
            </button>
          </div>
        </motion.div>
      )}
    </motion.div>
  )
}
