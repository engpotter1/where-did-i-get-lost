import { useEffect } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import type { Lang, T } from '../i18n'

interface Props {
  open: boolean
  lang: Lang
  t: T
  onDone: () => void
}

const LINES = ['y = (3x² + 1)⁵', 'dy/du = 5u⁴', 'dy/dx = 5u⁴ · 6x']
const EASE = [0.22, 1, 0.36, 1] as const

export default function Intro({ open, lang, t, onDone }: Props) {
  const reduced = useReducedMotion()

  // No auto-dismiss: the scene stays until the visitor skips or enters.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter') onDone()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onDone])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="intro"
          data-intro="1"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: 'blur(12px)', scale: 1.03 }}
          transition={{ duration: 0.85, ease: EASE }}
          onClick={onDone}
          className="fixed inset-0 z-[70] cursor-pointer overflow-hidden bg-[#05060a]"
        >
          {/* desk lamp light */}
          <motion.div
            aria-hidden
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.6, ease: 'easeOut' }}
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(90% 70% at 18% -12%, rgba(255,206,140,0.20), transparent 62%), radial-gradient(70% 60% at 88% 108%, rgba(70,96,180,0.16), transparent 66%)',
            }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{ background: 'radial-gradient(130% 100% at 50% 50%, transparent 34%, rgba(0,0,0,0.9) 100%)' }}
          />

          <button
            onClick={(e) => {
              e.stopPropagation()
              onDone()
            }}
            className="focus-ring absolute end-3 top-3 z-30 flex items-center gap-1.5 rounded-full border border-white/12 bg-black/40 px-3 py-1.5 text-[10.5px] text-white/60 backdrop-blur transition hover:border-white/30 hover:text-white sm:end-5 sm:top-5 sm:px-3.5 sm:text-[11px]"
          >
            {t('intro.skip')}
            <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>

          {/* one column, everything inside the viewport */}
          <div className="relative z-10 mx-auto flex h-full w-full max-w-[860px] flex-col items-center justify-center gap-[clamp(14px,3.2vh,34px)] px-3 py-10 sm:px-6 sm:py-12">
            <div className="relative w-full max-w-[820px] pb-9 sm:pb-12">
              <motion.div
                initial={{ y: reduced ? 0 : 420, rotate: reduced ? -1 : 6, opacity: 0 }}
                animate={{ y: 0, rotate: -1, opacity: 1 }}
                transition={{ duration: reduced ? 0.4 : 1.4, ease: EASE }}
                className="paper relative w-full px-4 py-5 sm:px-11 sm:py-10"
                style={{ boxShadow: '0 50px 100px -46px rgba(0,0,0,0.95), 0 2px 0 rgba(255,255,255,0.6) inset' }}
              >
                <div className="mb-3 flex items-center justify-between sm:mb-5">
                  <span className="mono text-[8px] uppercase tracking-[0.22em] text-[#9a7b4d] sm:text-[8.5px] sm:tracking-[0.24em]">
                    calculus · q3
                  </span>
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.3, duration: 0.6 }}
                    className="mono text-[8px] tracking-[0.16em] text-[#b4402f] sm:text-[8.5px]"
                  >
                    {lang === 'ar' ? 'مسودة الطالب' : "student's draft"}
                  </motion.span>
                </div>

                <div className="space-y-0.5 sm:space-y-1.5">
                  {LINES.map((line, i) => (
                    <motion.div
                      key={line}
                      initial={{ clipPath: 'inset(0 100% 0 0)', opacity: 0.2 }}
                      animate={{ clipPath: 'inset(0 0% 0 0)', opacity: 1 }}
                      transition={{ delay: reduced ? 0.2 : 1.4 + i * 0.4, duration: reduced ? 0.3 : 0.6, ease: 'easeOut' }}
                      className="mono relative text-[clamp(11px,3.1vw,19px)] leading-[26px] text-[#2a2118] sm:leading-[30px]"
                      dir="ltr"
                      style={{ textAlign: 'left' }}
                    >
                      <span className="relative inline-block px-1.5 sm:px-2.5">
                        {line}
                        {i === 2 && (
                          <svg
                            aria-hidden
                            viewBox="0 0 300 40"
                            preserveAspectRatio="none"
                            className="pointer-events-none absolute inset-0 h-full w-full"
                          >
                            <motion.ellipse
                              cx="150"
                              cy="20"
                              rx="145"
                              ry="17"
                              fill="none"
                              stroke="#b4402f"
                              strokeWidth="1.8"
                              strokeLinecap="round"
                              initial={{ pathLength: 0, opacity: 0 } as any}
                              animate={{ pathLength: 1, opacity: 0.8 } as any}
                              transition={{ delay: reduced ? 0.4 : 2.9, duration: reduced ? 0.3 : 0.8, ease: 'easeInOut' }}
                            />
                          </svg>
                        )}
                      </span>
                      {i === 2 && (
                        <motion.span
                          aria-hidden
                          initial={{ opacity: 0, scale: 0.4 }}
                          animate={{ opacity: 0.9, scale: 1 }}
                          transition={{ delay: reduced ? 0.4 : 2.85, duration: 0.45, ease: EASE }}
                          className="absolute end-0 top-1.5 h-2 w-2 rounded-full bg-[#b4402f] sm:top-2 sm:h-2.5 sm:w-2.5"
                        />
                      )}
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* margin note, kept inside the screen on phones */}
              <motion.div
                initial={{ opacity: 0, y: 14, rotate: lang === 'ar' ? 5 : -5 }}
                animate={{ opacity: 1, y: 0, rotate: lang === 'ar' ? -2 : 2 }}
                transition={{ delay: reduced ? 0.5 : 3.3, duration: 0.75, ease: EASE }}
                className="absolute -bottom-1 start-1 z-20 w-[min(60%,230px)] rounded-[4px] border border-[#c9b18a] bg-[#fbf6e8] p-2.5 shadow-[0_22px_46px_-22px_rgba(0,0,0,0.9)] sm:-bottom-6 sm:start-[-14px] sm:w-[240px] sm:p-3"
              >
                <p className="hand text-[12.5px] leading-[1.55] text-[#8c2f2f] sm:text-[14px] sm:leading-[1.6]">
                  {lang === 'ar' ? 'هنا بالظبط وقفت — والباقي كان هيطلع لوحده.' : 'This is exactly where you stopped.'}
                </p>
              </motion.div>
            </div>

            <div className="flex flex-col items-center text-center">
              <motion.h1
                initial={{ opacity: 0, y: 22, filter: 'blur(10px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ delay: reduced ? 0.6 : 4.2, duration: 0.9, ease: EASE }}
                className="font-display text-[clamp(28px,8.4vw,58px)] leading-[1.1] text-white"
                style={{ textShadow: '0 10px 40px rgba(0,0,0,0.9)' }}
              >
                {t('app.name')}
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: reduced ? 0.8 : 4.6, duration: 0.7 }}
                className="mt-1.5 text-[9px] uppercase tracking-[0.26em] text-white/40 sm:mt-2 sm:text-[10px] sm:tracking-[0.3em]"
                dir="ltr"
              >
                {lang === 'ar' ? 'Where Did I Get Lost?' : 'فين توهت؟'}
              </motion.p>

              <motion.button
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: reduced ? 1.0 : 5.1, duration: 0.65 }}
                onClick={(e) => {
                  e.stopPropagation()
                  onDone()
                }}
                className="focus-ring btn-gold mt-4 rounded-full px-7 py-2.5 text-[12.5px] font-semibold sm:mt-5 sm:px-8 sm:py-3 sm:text-[13px]"
              >
                {t('intro.enter')}
              </motion.button>
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: reduced ? 1.2 : 5.5, duration: 0.8 }}
                className="mt-2.5 text-[9.5px] text-white/25 sm:text-[10px]"
              >
                {t('intro.hint')}
              </motion.span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
