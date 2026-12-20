import { useEffect, useRef } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import type { Lang, T } from '../i18n'

interface Props {
  open: boolean
  lang: Lang
  t: T
  onDone: () => void
}

const DOTS = [0, 1, 2, 3, 4]
const BREAK = 2

export default function Intro({ open, lang, t, onDone }: Props) {
  const reduced = useReducedMotion()
  const timer = useRef<number | null>(null)

  useEffect(() => {
    if (!open) return
    const delay = reduced ? 1600 : 7200
    timer.current = window.setTimeout(onDone, delay)
    return () => {
      if (timer.current) window.clearTimeout(timer.current)
    }
  }, [open, onDone, reduced])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: 'blur(10px)', scale: 1.03 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          onClick={onDone}
          className="fixed inset-0 z-[70] flex cursor-pointer flex-col items-center justify-center overflow-hidden bg-[#04060b] px-6"
        >
          {/* cinematic light + vignette */}
          <motion.div
            aria-hidden
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2.6 }}
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(58% 48% at 50% 42%, rgba(232,181,102,0.13), transparent 72%), radial-gradient(42% 42% at 76% 78%, rgba(88,120,255,0.12), transparent 72%)',
            }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{ background: 'radial-gradient(120% 90% at 50% 50%, transparent 42%, rgba(0,0,0,0.85) 100%)' }}
          />
          {/* frame corners */}
          {[
            'top-5 start-5 border-t border-s',
            'top-5 end-5 border-t border-e',
            'bottom-5 start-5 border-b border-s',
            'bottom-5 end-5 border-b border-e',
          ].map((cls) => (
            <motion.span
              key={cls}
              aria-hidden
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.35 }}
              transition={{ delay: 0.4, duration: 1.4 }}
              className={`pointer-events-none absolute h-6 w-6 border-white/40 ${cls}`}
            />
          ))}

          <button
            onClick={(e) => {
              e.stopPropagation()
              onDone()
            }}
            className="focus-ring absolute end-5 top-5 flex items-center gap-1.5 rounded-full border border-white/12 px-3.5 py-1.5 text-[11px] text-white/55 transition hover:border-white/30 hover:text-white"
          >
            {t('intro.skip')}
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>

          <motion.div
            initial={{ scale: reduced ? 1 : 1.07, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex w-full max-w-3xl flex-col items-center"
          >
            {/* the line that breaks */}
            <div className="relative mb-14 flex w-full items-center" dir="ltr">
              {DOTS.map((i) => {
                const isBreak = i === BREAK
                return (
                  <div key={i} className="flex flex-1 items-center last:flex-none">
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.35 + i * 0.12, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      className="relative"
                    >
                      <motion.span
                        animate={
                          isBreak
                            ? { backgroundColor: '#f97362', boxShadow: '0 0 26px 3px rgba(249,115,98,0.55)' }
                            : {}
                        }
                        transition={{ delay: 1.35, duration: 0.6 }}
                        className="block h-2.5 w-2.5 rounded-full bg-[#e8b566]"
                      />
                      {isBreak && (
                        <>
                          <motion.span
                            initial={{ scale: 0.4, opacity: 0 }}
                            animate={{ scale: [0.4, 2.8], opacity: [0, 0.45, 0] }}
                            transition={{ delay: 1.45, duration: 1.7, repeat: 2, repeatDelay: 0.5 }}
                            className="absolute inset-0 -m-3 rounded-full border border-[#f97362]"
                          />
                          <motion.span
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1.65, duration: 0.55 }}
                            className="mono absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap text-[9px] tracking-[0.24em] text-[#f97362]"
                          >
                            STEP 03 ?
                          </motion.span>
                        </>
                      )}
                    </motion.div>
                    {i < DOTS.length - 1 && (
                      <motion.div
                        initial={{ scaleX: 0, opacity: 0 }}
                        animate={{
                          scaleX: 1,
                          opacity: i === BREAK - 1 || i === BREAK ? 0.2 : 0.5,
                        }}
                        transition={{
                          delay: 0.28 + i * 0.12,
                          duration: 0.55,
                          ease: [0.22, 1, 0.36, 1],
                          opacity: { delay: i === BREAK - 1 || i === BREAK ? 1.5 : 0.3, duration: 0.6 },
                        }}
                        style={{ transformOrigin: 'left center' }}
                        className="mx-2 h-px flex-1 bg-gradient-to-r from-[#e8b566]/70 to-[#e8b566]/20"
                      />
                    )}
                  </div>
                )
              })}
            </div>

            <div className="text-center">
              <motion.p
                initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ delay: 1.85, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-[clamp(25px,5vw,44px)] leading-[1.3] text-white/85"
              >
                {t('intro.line1')}
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 22, filter: 'blur(12px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ delay: 2.25, duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
                className="font-display mt-2 bg-gradient-to-r from-white via-[#ffe6bf] to-[#d9a259] bg-clip-text text-[clamp(29px,6.2vw,58px)] leading-[1.18] text-transparent"
              >
                {t('intro.line2')}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.95, duration: 0.8 }}
                className="mt-11 flex flex-col items-center gap-5"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-[19px] text-white/85">{t('app.name')}</span>
                  <span className="text-[10px] uppercase tracking-[0.26em] text-white/30" dir="ltr">
                    {lang === 'ar' ? 'Where Did I Get Lost?' : 'فين توهت؟'}
                  </span>
                </div>

                <motion.button
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 3.2, duration: 0.6 }}
                  onClick={(e) => {
                    e.stopPropagation()
                    onDone()
                  }}
                  className="focus-ring btn-gold rounded-full px-8 py-3 text-[13.5px] font-semibold"
                >
                  {t('intro.enter')}
                </motion.button>
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 3.7, duration: 0.9 }}
                  className="text-[10.5px] text-white/25"
                >
                  {t('intro.hint')}
                </motion.span>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            aria-hidden
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: reduced ? 1.4 : 6.8, ease: 'linear' }}
            style={{ transformOrigin: lang === 'ar' ? 'right center' : 'left center' }}
            className="absolute bottom-0 start-0 h-[2px] w-full bg-gradient-to-r from-transparent via-[#e8b566]/50 to-transparent"
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
