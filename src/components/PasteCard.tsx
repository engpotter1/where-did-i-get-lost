import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import Reveal from './Reveal'
import type { Lang, T } from '../i18n'
import { PROBLEMS } from '../data/problems'
import { segmentSteps } from '../engine/analyze'
import type { CuratedProblem } from '../data/problems'

interface Props {
  lang: Lang
  t: T
  value: string
  onChange: (v: string) => void
  onAnalyze: () => void
  onSample: (p: CuratedProblem) => void
  loading: boolean
  error: string | null
}

export default function PasteCard({ lang, t, value, onChange, onAnalyze, onSample, loading, error }: Props) {
  const fileRef = useRef<HTMLInputElement>(null)
  const [fileName, setFileName] = useState<string | null>(null)
  const [fileNote, setFileNote] = useState<string | null>(null)

  async function handleFile(file: File | undefined) {
    if (!file) return
    setFileNote(null)
    const ok = /\.(txt|md|markdown|tex|csv|py|js|ts)$/i.test(file.name) || file.type.startsWith('text/')
    if (!ok) {
      setFileNote(t('paste.imageNote'))
      return
    }
    if (file.size > 200_000) {
      setFileNote(t('paste.fileHint'))
      return
    }
    const text = await file.text()
    onChange(text)
    setFileName(file.name)
  }

  return (
    <Reveal>
    <section id="start" className="glass relative scroll-mt-24 overflow-hidden rounded-[26px] p-1">
      <div className="rounded-[22px] bg-[#080b14]/60 p-5 sm:p-7">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-lg text-white">{t('paste.title')}</h2>
            <p className="mt-1 text-xs text-white/45">{t('paste.label')}</p>
          </div>
          <div className="flex items-center gap-2">
            <input
              ref={fileRef}
              type="file"
              accept=".txt,.md,.markdown,.tex,.csv,.py,.js,.ts,text/*"
              className="hidden"
              onChange={(e) => handleFile(e.target.files?.[0])}
            />
            <button
              onClick={() => fileRef.current?.click()}
              className="focus-ring chip flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px]"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M12 3v13M7 8l5-5 5 5" />
              </svg>
              {t('paste.file')}
            </button>
            {value && (
              <button
                onClick={() => {
                  onChange('')
                  setFileName(null)
                }}
                className="focus-ring rounded-full px-2 py-1.5 text-[11px] text-white/40 transition hover:text-white/80"
              >
                {t('paste.clear')}
              </button>
            )}
          </div>
        </div>

        <div className="relative">
          <textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={t('paste.placeholder')}
            spellCheck={false}
            dir="auto"
            rows={9}
            className="focus-ring mono w-full resize-y rounded-2xl border border-white/[0.08] bg-black/40 p-4 text-[12.5px] leading-[1.9] text-white/85 placeholder:text-white/25"
          />
          <div className="pointer-events-none absolute bottom-3 end-3 flex items-center gap-2 text-[10px] text-white/30">
            {fileName && <span className="truncate max-w-[140px] text-[#e8b566]/80">{fileName}</span>}
            {value.trim().length > 24 && (
              <span className="text-[#e8b566]/70">
                ≈ {segmentSteps(value).steps.length} {t('paste.stepsEstimate')}
              </span>
            )}
            <span>{value.length}</span>
          </div>
        </div>

        {(fileNote || error) && (
          <p className="mt-3 rounded-lg border border-[#f97362]/25 bg-[#f97362]/[0.06] px-3 py-2 text-[11.5px] text-[#ffb4a8]">
            {error || fileNote}
          </p>
        )}

        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[10px] text-white/30">{t('paste.sampleTitle')}</span>
            {PROBLEMS.slice(0, 3).map((p) => (
              <button
                key={p.id}
                onClick={() => onSample(p)}
                className="focus-ring chip rounded-full px-2.5 py-1 text-[10.5px]"
              >
                {lang === 'ar' ? p.titleAr : p.titleEn}
              </button>
            ))}
          </div>

          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={onAnalyze}
            disabled={loading}
            className="focus-ring btn-gold flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
          >
            {loading ? (
              <>
                <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-black/25 border-t-black/80" />
                {t('analyze.title')}…
              </>
            ) : (
              <>
                {t('paste.analyze')}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </>
            )}
          </motion.button>
        </div>
      </div>
    </section>
    </Reveal>
  )
}
