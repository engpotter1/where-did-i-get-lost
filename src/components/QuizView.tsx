import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { Lang, T } from '../i18n'
import { buildQuestions, exerciseFor, marginFor, skillOf, type Analysis } from '../engine/analyze'
import { SKILL_BY_ID } from '../data/skills'
import MarginNote from './MarginNote'
import ExerciseCard from './ExerciseCard'

export interface AnswerRecord {
  stepId: string
  optionId: string | null
  correct: boolean
}

interface Props {
  analysis: Analysis
  lang: Lang
  t: T
  onFinish: (answers: AnswerRecord[]) => void
  onBack: () => void
}

const LETTERS = ['A', 'B', 'C', 'D']

export default function QuizView({ analysis, lang, t, onFinish, onBack }: Props) {
  const questions = useMemo(() => buildQuestions(analysis.steps, lang), [analysis.steps, lang])
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState<AnswerRecord[]>([])
  const [picked, setPicked] = useState<string | null>(null)
  const [showNote, setShowNote] = useState(false)

  const question = questions[index]
  const step = analysis.steps[index]
  const skill = skillOf(step)
  const answered = picked !== null
  const pickedCorrect = answered && question.options.find((o) => o.id === picked)?.correct === true

  function choose(optionId: string | null) {
    if (answered) return
    const correct = optionId !== null && question.options.find((o) => o.id === optionId)?.correct === true
    setPicked(optionId ?? 'idk')
    setAnswers((prev) => [...prev, { stepId: step.id, optionId, correct }])
    if (!correct) setShowNote(true)
  }

  function advance() {
    setPicked(null)
    setShowNote(false)
    if (index + 1 >= questions.length) {
      onFinish(answers)
    } else {
      setIndex(index + 1)
    }
  }

  function stop() {
    onFinish(answers)
  }

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (!answered) {
        const n = Number(e.key)
        if (n >= 1 && n <= question.options.length) {
          e.preventDefault()
          choose(question.options[n - 1].id)
        } else if (e.key === '0' || e.key.toLowerCase() === 'i') {
          e.preventDefault()
          choose(null)
        }
      } else if (e.key === 'Enter') {
        e.preventDefault()
        advance()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const progress = ((index + (answered ? 1 : 0)) / questions.length) * 100
  const margin = marginFor(step, lang)
  const exercise = exerciseFor(step, lang)

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto max-w-6xl"
    >
      <div className="mb-5 flex items-center justify-between gap-4">
        <button onClick={onBack} className="focus-ring flex items-center gap-2 text-[12px] text-white/45 hover:text-white">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M11 18l-6-6 6-6" />
          </svg>
          {t('analyze.back')}
        </button>
        <span className="mono text-[10.5px] text-white/40">
          {t('quiz.progress')} {index + 1} {t('quiz.of')} {questions.length}
        </span>
      </div>

      <div className="mb-6 h-[3px] w-full overflow-hidden rounded-full bg-white/[0.07]">
        <motion.div
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="h-full rounded-full bg-gradient-to-r from-[#e8b566] to-[#f5d7a3]"
        />
      </div>

      <div className="mb-6 flex flex-wrap gap-1.5">
        {analysis.steps.map((s, i) => {
          const a = answers.find((x) => x.stepId === s.id)
          const state = a ? (a.correct ? 'ok' : 'bad') : i === index ? 'now' : 'idle'
          return (
            <span
              key={s.id}
              className={[
                'mono grid h-6 min-w-6 place-items-center rounded-md px-1 text-[9.5px] transition',
                state === 'ok' ? 'bg-[#6ee7b7]/15 text-[#6ee7b7]' : '',
                state === 'bad' ? 'bg-[#f97362]/15 text-[#f97362]' : '',
                state === 'now' ? 'bg-white/10 text-white/80 ring-1 ring-[#e8b566]/40' : '',
                state === 'idle' ? 'bg-white/[0.03] text-white/25' : '',
              ].join(' ')}
            >
              {a ? (a.correct ? '✓' : '✕') : String(i + 1).padStart(2, '0')}
            </span>
          )
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div>
          <div className="glass relative overflow-hidden rounded-[22px] p-5 sm:p-6">
            <span aria-hidden className="absolute inset-y-0 start-0 w-[2px] bg-gradient-to-b from-[#e8b566]/70 via-[#e8b566]/20 to-transparent" />
            <div className="mb-4 flex items-center justify-between">
              <span className="mono text-[9.5px] uppercase tracking-[0.2em] text-white/35">
                {t('misc.step')} {String(index + 1).padStart(2, '0')}
              </span>
              <span className="rounded-full border border-white/10 px-2 py-0.5 text-[9.5px] text-white/40">
                {answered ? (lang === 'ar' ? skill.titleAr : skill.titleEn) : t('quiz.skillHidden')}
              </span>
            </div>

            <div className="flex overflow-hidden rounded-xl border border-white/[0.08] bg-black/45">
              <div className="mono flex w-9 shrink-0 items-start justify-center border-e border-white/[0.06] py-4 text-[10.5px] text-white/25">
                {String(index + 1).padStart(2, '0')}
              </div>
              <div className="mono flex-1 whitespace-pre-wrap p-4 text-[13px] leading-[1.95] text-white/85" dir="auto">
                {step.text}
              </div>
            </div>

            <h3 className="mt-6 text-[15px] font-medium text-white/90">{question.prompt}</h3>

            <div className="mt-4 space-y-2">
              {question.options.map((opt, i) => {
                const isPicked = picked === opt.id
                const revealCorrect = answered && opt.correct
                const revealWrong = answered && isPicked && !opt.correct
                return (
                  <motion.button
                    key={opt.id}
                    onClick={() => choose(opt.id)}
                    disabled={answered}
                    whileTap={answered ? undefined : { scale: 0.995 }}
                    className={[
                      'focus-ring flex w-full items-start gap-3 rounded-xl border px-3.5 py-3 text-start text-[12.5px] leading-relaxed transition',
                      revealCorrect
                        ? 'border-[#6ee7b7]/45 bg-[#6ee7b7]/[0.08] text-white'
                        : revealWrong
                        ? 'border-[#f97362]/45 bg-[#f97362]/[0.07] text-white/85'
                        : answered
                        ? 'border-white/[0.06] text-white/35'
                        : 'border-white/[0.08] text-white/70 hover:border-white/20 hover:bg-white/[0.03]',
                    ].join(' ')}
                  >
                    <span
                      aria-hidden
                      className={[
                        'mono mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded text-[9.5px]',
                        revealCorrect
                          ? 'bg-[#6ee7b7] text-black'
                          : revealWrong
                          ? 'bg-[#f97362] text-black'
                          : 'bg-white/[0.06] text-white/40',
                      ].join(' ')}
                    >
                      {LETTERS[i]}
                    </span>
                    <span>{opt.text}</span>
                  </motion.button>
                )
              })}

              {!answered && (
                <p className="mt-2 text-[10px] text-white/25">{t('quiz.keys')}</p>
              )}
              {!answered && (
                <button
                  onClick={() => choose(null)}
                  className="focus-ring mt-1 w-full rounded-xl border border-dashed border-white/12 px-3.5 py-2.5 text-[11.5px] text-white/40 transition hover:border-white/25 hover:text-white/70"
                >
                  {t('quiz.idk')}
                </button>
              )}
            </div>

            <AnimatePresence>
              {answered && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-5 flex flex-col gap-3"
                >
                  <p aria-live="polite" className={`text-[12.5px] ${pickedCorrect ? 'text-[#6ee7b7]' : 'text-[#ffb4a8]'}`}>
                    {pickedCorrect ? t('quiz.correct') : t('quiz.wrong')}{' '}
                    <span className="text-white/70">{lang === 'ar' ? skill.actionAr : skill.actionEn}</span>
                  </p>
                  {!pickedCorrect && picked && SKILL_BY_ID[picked] && (
                    <p className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2 text-[11.5px] leading-relaxed text-white/45">
                      {t('quiz.distractor')}{' '}
                      <span className="text-white/70">
                        {lang === 'ar' ? SKILL_BY_ID[picked].titleAr : SKILL_BY_ID[picked].titleEn}
                      </span>
                      {' — '}
                      {t('quiz.distractorTail')}
                    </p>
                  )}
                  <div className="flex flex-wrap gap-2">
                    <button onClick={advance} className="focus-ring btn-gold rounded-full px-5 py-2.5 text-[12.5px] font-semibold">
                      {index + 1 >= questions.length ? t('quiz.finish') : t('quiz.next')}
                    </button>
                    {!pickedCorrect && (
                      <button onClick={stop} className="focus-ring btn-ghost rounded-full px-4 py-2.5 text-[12px]">
                        {t('quiz.stop')}
                      </button>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="lg:pt-2">
          <AnimatePresence mode="wait">
            {showNote ? (
              <motion.div key={`note-${step.id}`} className="space-y-3">
                <MarginNote note={margin} lang={lang} t={t} stepLabel={`${t('misc.step')} ${index + 1}`} />
                <ExerciseCard lang={lang} t={t} q={exercise.q} a={exercise.a} hint={exercise.hint} />
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="rounded-2xl border border-dashed border-white/[0.09] p-5 text-center"
              >
                <div className="mx-auto mb-3 grid h-9 w-9 place-items-center rounded-full border border-white/10 text-white/25">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <path d="M4 19V5a2 2 0 0 1 2-2h9l5 5v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />
                    <path d="M8 12h8M8 16h5" />
                  </svg>
                </div>
                <p className="text-[11.5px] leading-relaxed text-white/35">{t('quiz.marginEmpty')}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  )
}
