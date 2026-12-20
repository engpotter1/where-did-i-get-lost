import { motion } from 'framer-motion'
import Logo from './Logo'
import type { Lang, T } from '../i18n'

interface Props {
  lang: Lang
  t: T
  onToggleLang: () => void
  onSettings: () => void
  onHome: () => void
  onSamples: () => void
  onHow: () => void
}

export default function Header({ lang, t, onToggleLang, onSettings, onHome, onSamples, onHow }: Props) {
  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
      className="sticky top-0 z-40 border-b border-white/[0.06] bg-[#05070d]/75 backdrop-blur-xl"
    >
      <div className="mx-auto flex h-[64px] max-w-6xl items-center justify-between gap-4 px-4 sm:h-[70px] sm:px-8">
        <button onClick={onHome} className="focus-ring group flex items-center gap-2.5 rounded-xl">
          <Logo size={32} />
          <span className="flex flex-col items-start leading-none">
            <span className="font-display text-[16px] tracking-tight text-white sm:text-[17px]">{t('app.name')}</span>
            <span className="mt-1 hidden text-[9px] uppercase tracking-[0.2em] text-white/30 sm:block">
              Understand &amp; Diagnose
            </span>
          </span>
        </button>

        <nav className="hidden items-center gap-1 md:flex">
          <button
            onClick={onHow}
            className="focus-ring rounded-lg px-3 py-2 text-[12.5px] text-white/55 transition hover:text-white"
          >
            {t('nav.how')}
          </button>
          <button
            onClick={onSamples}
            className="focus-ring rounded-lg px-3 py-2 text-[12.5px] text-white/55 transition hover:text-white"
          >
            {t('nav.samples')}
          </button>
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={onToggleLang}
            className="focus-ring flex h-9 items-center rounded-full border border-white/10 px-3 text-[11.5px] font-medium text-white/70 transition hover:border-white/25 hover:text-white"
            aria-label="Switch language"
          >
            {lang === 'ar' ? 'EN' : 'عربي'}
          </button>
          <button
            onClick={onSettings}
            className="focus-ring grid h-9 w-9 place-items-center rounded-full border border-white/10 text-white/55 transition hover:border-white/25 hover:text-white"
            aria-label={t('nav.settings')}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
              <circle cx="12" cy="12" r="3" />
              <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1A1.7 1.7 0 0 0 9 19.4a1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" />
            </svg>
          </button>
        </div>
      </div>
    </motion.header>
  )
}
