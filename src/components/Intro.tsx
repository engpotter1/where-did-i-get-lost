import { useEffect } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import type { Lang, T } from '../i18n'

interface Props {
  open: boolean
  lang: Lang
  t: T
  onDone: () => void
}

const LINES = [
  'y = (3x² + 1)⁵',
  'dy/du = 5u⁴',
  'dy/dx = 5u⁴ · 6x',
]

const EASE = [0.22, 1, 0.36, 1] as const

export default function Intro({ open, lang, t, onDone }: Props) {
  const reduced = useReducedMotion()

  // No auto-dismiss: the intro stays until the visitor skips or enters.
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
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: 'blur(12px)', scale: 1.04 }}
          transition={{ duration: 0.85, ease: EASE }}
          onClick={onDone}
          data-intro="1"
          className="fixed inset-0 z-[70] flex cursor-pointer items-center justify-center overflow-hidden bg-[#05060a] px-5"
        >
          <motion.div
            aria-hidden
            initial={{ scale: 1.06 }}
            animate={{ scale: 1 }}
            transition={{ duration: 9, ease: 'linear' }}
            className="pointer-events-none absolute inset-0"
          />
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
            className="focus-ring absolute end-5 top-5 z-20 flex items-center gap-1.5 rounded-full border border-white/12 bg-black/30 px-3.5 py-1.5 text-[11px] text-white/55 backdrop-blur transition hover:border-white/30 hover:text-white"
          >
            {t('intro.skip')}
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>

          {/* the desk sheet */}
          <div className="relative flex w-full flex-col items-center pb-[26vh] pt-[6vh]">
          <motion.div
            initial={{ y: reduced ? 0 : 520, rotate: reduced ? -1.2 : 7, opacity: 0, scale: 1 }}
            animate={{ y: 0, rotate: -1.2, opacity: 1 }}
            transition={{ duration: reduced ? 0.4 : 1.5, ease: EASE }}
            className="paper relative z-10 w-[min(96vw,820px)] px-6 py-8 sm:px-12 sm:py-11"
            style={{ boxShadow: '0 60px 120px -40px rgba(0,0,0,0.95), 0 2px 0 rgba(255,255,255,0.6) inset' }}
          >
            {/* ruled paper is the .paper background; content sits on it */}
            <div className="mb-5 flex items-center justify-between">
              <span className="mono text-[8.5px] uppercase tracking-[0.24em] text-[#9a7b4d]">calculus · q3</span>
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.4, duration: 0.6 }}
                className="mono text-[8.5px] tracking-[0.18em] text-[#b4402f]"
              >
                {lang === 'ar' ? 'مسودة الطالب' : "student's draft"}
              </motion.span>
            </div>

            <div className="space-y-1.5">
              {LINES.map((line, i) => (
                <motion.div
                  key={line}
                  initial={{ clipPath: 'inset(0 100% 0 0)', opacity: 0.2 }}
                  animate={{ clipPath: 'inset(0 0% 0 0)', opacity: 1 }}
                  transition={{ delay: reduced ? 0.2 : 1.5 + i * 0.42, duration: reduced ? 0.3 : 0.62, ease: 'easeOut' }}
                  className="mono relative text-[clamp(13px,2.4vw,19px)] leading-[30px] text-[#2a2118]"
                  dir="ltr"
                  style={{ textAlign: 'left' }}
                >
                  <span className="relative inline-block px-2.5">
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
                        transition={{ delay: reduced ? 0.4 : 3.05, duration: reduced ? 0.3 : 0.85, ease: 'easeInOut' }}
                      />
                    </svg>
                  )}
                  {i === 2 && (
                    <motion.span
                      aria-hidden
                      initial={{ opacity: 0, scale: 0.4 }}
                      animate={{ opacity: 0.9, scale: 1 }}
                      transition={{ delay: reduced ? 0.4 : 3.0, duration: 0.5, ease: EASE }}
                      className="absolute -end-2 top-1 h-2.5 w-2.5 rounded-full bg-[#b4402f]"
                    />
                  )}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* margin note that slides in */}
            <motion.div
              initial={{ opacity: 0, x: lang === 'ar' ? 40 : -40, rotate: lang === 'ar' ? 6 : -6 }}
              animate={{ opacity: 1, x: 0, rotate: lang === 'ar' ? -2.4 : 2.4 }}
              transition={{ delay: reduced ? 0.5 : 3.5, duration: 0.8, ease: EASE }}
              className="absolute -bottom-12 z-20 w-[200px] rounded-[4px] border border-[#c9b18a] bg-[#fbf6e8] p-3 shadow-[0_24px_50px_-20px_rgba(0,0,0,0.9)] sm:w-[240px]"
              style={{ insetInlineStart: '-22px' }}
            >
              <p className="hand text-[14px] leading-[1.6] text-[#8c2f2f]">
                {lang === 'ar' ? 'هنا بالظبط وقفت — والباقي كان هيطلع لوحده.' : 'This is exactly where you stopped.'}
              </p>
            </motion.div>
          </motion.div>
          </div>

          {/* title rises out of the page */}
          <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[46vh] bg-gradient-to-t from-[#05060a] via-[#05060a]/85 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-[7%] flex flex-col items-center">
            <motion.h1
              initial={{ opacity: 0, y: 26, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ delay: reduced ? 0.6 : 4.5, duration: 1.0, ease: EASE }}
              className="font-display text-center text-[clamp(30px,7vw,64px)] leading-[1.15] text-white"
              style={{ textShadow: '0 10px 40px rgba(0,0,0,0.9)' }}
            >
              {t('app.name')}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: reduced ? 0.8 : 4.9, duration: 0.8 }}
              className="mt-2 text-[10px] uppercase tracking-[0.3em] text-white/40"
              dir="ltr"
            >
              {lang === 'ar' ? 'Where Did I Get Lost?' : 'فين توهت؟'}
            </motion.p>

            <motion.button
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: reduced ? 1.0 : 5.5, duration: 0.7 }}
              onClick={(e) => {
                e.stopPropagation()
                onDone()
              }}
              className="focus-ring btn-gold pointer-events-auto mt-6 rounded-full px-8 py-3 text-[13px] font-semibold"
            >
              {t('intro.enter')}
            </motion.button>
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: reduced ? 1.2 : 6.0, duration: 0.8 }}
              className="mt-3 text-[10px] text-white/25"
            >
              {t('intro.hint')}
            </motion.span>
          </div>

          <motion.div
            aria-hidden
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: reduced ? 2 : 9.0, ease: 'linear' }}
            style={{ transformOrigin: lang === 'ar' ? 'right center' : 'left center' }}
            className="absolute bottom-0 start-0 h-[2px] w-full bg-gradient-to-r from-transparent via-[#e8b566]/40 to-transparent"
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
