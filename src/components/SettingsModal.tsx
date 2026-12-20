import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { Lang, T } from '../i18n'
import type { AiConfig } from '../engine/ai'

interface Props {
  open: boolean
  lang: Lang
  t: T
  cfg: AiConfig
  onClose: () => void
  onSave: (cfg: AiConfig) => void
  onWipe: () => void
}

export default function SettingsModal({ open, lang, t, cfg, onClose, onSave, onWipe }: Props) {
  const [draft, setDraft] = useState<AiConfig>(cfg)
  const [saved, setSaved] = useState(false)
  const [wiped, setWiped] = useState(false)

  useEffect(() => {
    if (open) {
      setDraft(cfg)
      setSaved(false)
      setWiped(false)
    }
  }, [open, cfg])

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
    }
    if (open) window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-end justify-center bg-black/70 p-3 backdrop-blur-sm sm:items-center"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 30, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 20, opacity: 0, scale: 0.99 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={t('settings.title')}
            className="glass max-h-[88vh] w-full max-w-lg overflow-y-auto rounded-[22px] p-5 sm:p-6"
          >
            <div className="mb-5 flex items-center justify-between">
              <h2 className="font-display text-lg text-white">{t('settings.title')}</h2>
              <button onClick={onClose} className="focus-ring grid h-8 w-8 place-items-center rounded-full border border-white/10 text-white/50 hover:text-white">
                ✕
              </button>
            </div>

            <div className="rounded-2xl border border-white/[0.07] p-4">
              <h3 className="text-[13px] font-medium text-white/85">{t('settings.aiTitle')}</h3>
              <p className="mt-1.5 text-[11.5px] leading-relaxed text-white/40">{t('settings.aiDesc')}</p>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1 block text-[10.5px] text-white/40">{t('settings.provider')}</span>
                  <select
                    value={draft.provider}
                    onChange={(e) => setDraft({ ...draft, provider: e.target.value as AiConfig['provider'] })}
                    className="focus-ring w-full rounded-lg border border-white/10 bg-black/40 px-3 py-2 text-[12px] text-white/80"
                  >
                    <option value="gemini">Google Gemini</option>
                    <option value="openai">OpenAI-compatible</option>
                  </select>
                </label>
                <label className="block">
                  <span className="mb-1 block text-[10.5px] text-white/40">{t('settings.model')}</span>
                  <input
                    value={draft.model}
                    onChange={(e) => setDraft({ ...draft, model: e.target.value })}
                    dir="ltr"
                    className="focus-ring mono w-full rounded-lg border border-white/10 bg-black/40 px-3 py-2 text-[12px] text-white/80"
                  />
                </label>
                <label className="block sm:col-span-2">
                  <span className="mb-1 block text-[10.5px] text-white/40">
                    {t('settings.key')} <span className="text-white/25">({t('misc.optional')})</span>
                  </span>
                  <input
                    type="password"
                    value={draft.apiKey}
                    onChange={(e) => setDraft({ ...draft, apiKey: e.target.value })}
                    dir="ltr"
                    autoComplete="off"
                    placeholder="AIza… / sk-…"
                    className="focus-ring mono w-full rounded-lg border border-white/10 bg-black/40 px-3 py-2 text-[12px] text-white/80 placeholder:text-white/20"
                  />
                </label>
                {draft.provider === 'openai' && (
                  <label className="block sm:col-span-2">
                    <span className="mb-1 block text-[10.5px] text-white/40">Base URL</span>
                    <input
                      value={draft.baseUrl}
                      onChange={(e) => setDraft({ ...draft, baseUrl: e.target.value })}
                      dir="ltr"
                      className="focus-ring mono w-full rounded-lg border border-white/10 bg-black/40 px-3 py-2 text-[12px] text-white/80"
                    />
                  </label>
                )}
              </div>

              <label className="mt-4 flex items-center gap-2.5 text-[12px] text-white/70">
                <input
                  type="checkbox"
                  checked={draft.enabled}
                  onChange={(e) => setDraft({ ...draft, enabled: e.target.checked })}
                  className="h-4 w-4 accent-[#e8b566]"
                />
                {t('settings.enable')}
              </label>
              <p className="mt-2 text-[10.5px] text-white/25">{t('settings.keyWarn')}</p>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              <button
                onClick={() => {
                  onSave(draft)
                  setSaved(true)
                }}
                className="focus-ring btn-gold rounded-full px-5 py-2.5 text-[12.5px] font-semibold"
              >
                {saved ? t('settings.saved') : t('settings.save')}
              </button>
              <button
                onClick={() => {
                  onWipe()
                  setWiped(true)
                }}
                className="focus-ring rounded-full border border-[#f97362]/30 px-4 py-2.5 text-[12px] text-[#ffb4a8] transition hover:bg-[#f97362]/10"
              >
                {wiped ? t('settings.cleared') : t('settings.clear')}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
