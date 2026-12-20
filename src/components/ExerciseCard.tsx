import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { Lang, T } from '../i18n'

interface Props {
  lang: Lang
  t: T
  q: string
  a: string
  hint: string
  onGraded?: (gotIt: boolean) => void
}

export default function ExerciseCard({ lang, t, q, a, hint, onGraded }: Props) {
  const [value, setValue] = useState('')
  const [showAnswer, setShowAnswer] = useState(false)
  const [showHint, setShowHint] = useState(false)
  const [graded, setGraded] = useState<null | boolean>(null)

  return (
    <div className="glass-soft rounded-2xl p-4 sm:p-5">
      <div className="mb-3 flex items-center gap-2">
        <span className="grid h-6 w-6 place-items-center rounded-full bg-[#e8b566]/15 text-[11px] text-[#e8b566]">✎</span>
        <h4 className="text-[12.5px] font-medium text-white/80">{t('result.exercise')}</h4>
      </div>

      <p className="mono text-[12.5px] leading-relaxed text-white/70" dir="auto">
        {q}
      </p>

      <div className="mt-3 flex flex-col gap-2 sm:flex-row">
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={t('exercise.placeholder')}
          dir="auto"
          className="focus-ring mono w-full rounded-xl border border-white/10 bg-black/40 px-3 py-2.5 text-[12px] text-white/85 placeholder:text-white/25"
        />
        <button
          onClick={() => setShowAnswer(true)}
          className="focus-ring btn-ghost shrink-0 rounded-xl px-4 py-2.5 text-[12px]"
        >
          {t('exercise.reveal')}
        </button>
      </div>

      <div className="mt-2 flex items-center gap-3">
        <button
          onClick={() => setShowHint((v) => !v)}
          className="text-[10.5px] text-white/35 underline-offset-4 hover:text-white/70 hover:underline"
        >
          {t('exercise.hint')}
        </button>
      </div>

      <AnimatePresence>
        {showHint && (
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-1 overflow-hidden text-[11.5px] text-[#e8b566]/80"
          >
            {hint}
          </motion.p>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showAnswer && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-3 rounded-xl border border-[#6ee7b7]/20 bg-[#6ee7b7]/[0.06] p-3"
          >
            <p className="mono text-[9px] uppercase tracking-[0.18em] text-[#6ee7b7]/70">{t('exercise.answer')}</p>
            <p className="mono mt-1 text-[12.5px] leading-relaxed text-white/85" dir="auto">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {showAnswer && (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button
            onClick={() => {
              setGraded(true)
              onGraded?.(true)
            }}
            className="focus-ring rounded-full border border-[#6ee7b7]/35 bg-[#6ee7b7]/10 px-3.5 py-1.5 text-[11px] text-[#a7f3d0]"
          >
            {t('exercise.gotIt')}
          </button>
          <button
            onClick={() => {
              setGraded(false)
              onGraded?.(false)
            }}
            className="focus-ring rounded-full border border-white/12 px-3.5 py-1.5 text-[11px] text-white/55"
          >
            {t('exercise.notYet')}
          </button>
          {graded !== null && (
            <span className={`text-[11px] ${graded ? 'text-[#6ee7b7]' : 'text-white/40'}`}>
              {graded ? t('exercise.gotItMsg') : t('exercise.notYetMsg')}
            </span>
          )}
        </div>
      )}
    </div>
  )
}
