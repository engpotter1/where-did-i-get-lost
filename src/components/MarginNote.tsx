import { motion } from 'framer-motion'
import type { Lang, T } from '../i18n'
import type { MarginNote as MarginNoteData } from '../engine/analyze'

interface Props {
  note: MarginNoteData
  lang: Lang
  t: T
  stepLabel: string
  compact?: boolean
}

export default function MarginNote({ note, lang, t, stepLabel, compact }: Props) {
  return (
    <motion.aside
      initial={{ opacity: 0, y: 26, rotate: lang === 'ar' ? 3 : -3 }}
      animate={{ opacity: 1, y: 0, rotate: lang === 'ar' ? -1.1 : 1.1 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className={`paper relative ${compact ? 'p-4' : 'p-5 sm:p-6'}`}
    >
      <div className="mb-2 flex items-center justify-between">
        <span className="mono text-[8.5px] uppercase tracking-[0.22em] text-[#9a7b4d]">
          {t('quiz.marginTitle')}
        </span>
        <span className="mono text-[8.5px] text-[#9a7b4d]">{stepLabel}</span>
      </div>

      <h4 className="hand text-[21px] leading-[28px] font-bold text-[#2a2118]">{note.title}</h4>

      <p className="hand mt-1 text-[16px] leading-[28px] text-[#3a2e20]">{note.note || note.action}</p>

      <div className="my-3 h-px w-full bg-[#c9b18a]/60" />

      <p className="hand text-[15.5px] leading-[28px] text-[#4a3a26]">{note.why}</p>

      <ul className="mt-2 space-y-0">
        {note.lesson.map((line, i) => (
          <li key={i} className="hand flex gap-2 text-[15.5px] leading-[28px] text-[#3a2e20]">
            <span className="text-[#9a7b4d]">—</span>
            <span>{line}</span>
          </li>
        ))}
      </ul>

      <div className="mt-2 flex gap-2">
        <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#b4402f]" />
        <p className="hand text-[15.5px] leading-[28px] text-[#8c2f2f]">
          <span className="opacity-70">{lang === 'ar' ? 'الغلطة الشائعة: ' : 'Common slip: '}</span>
          {note.mistake}
        </p>
      </div>

      <svg
        aria-hidden
        viewBox="0 0 120 60"
        className="pointer-events-none absolute -top-9 h-10 w-20 text-[#8c2f2f]/60"
        style={{ insetInlineEnd: '18px', transform: lang === 'ar' ? 'scaleX(-1)' : 'none' }}
      >
        <path d="M6 52C30 50 44 34 52 10" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeDasharray="3 4" />
        <path d="M52 10l-7 6M52 10l2 9" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      </svg>
    </motion.aside>
  )
}
