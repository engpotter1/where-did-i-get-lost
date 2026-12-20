import type { T } from '../i18n'

export default function Footer({ t, repoUrl, onReplayIntro }: { t: T; repoUrl?: string; onReplayIntro?: () => void }) {
  return (
    <footer className="mt-20 border-t border-white/[0.06] py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 sm:px-8">
        <div className="flex flex-col gap-1">
          <p className="text-[12px] text-white/55">{t('footer.team')}</p>
          <p className="text-[11px] text-white/30">{t('footer.built')}</p>
        </div>
        <p className="max-w-2xl text-[11px] leading-relaxed text-white/30">{t('footer.ai')}</p>
        <div className="flex flex-wrap items-center gap-4">
          {repoUrl && (
            <a
              href={repoUrl}
              target="_blank"
              rel="noreferrer"
              className="w-fit text-[11px] text-[#e8b566]/80 underline-offset-4 hover:underline"
            >
              {t('footer.source')} ↗
            </a>
          )}
          {onReplayIntro && (
            <button
              onClick={onReplayIntro}
              className="focus-ring flex items-center gap-1.5 rounded-full border border-white/12 px-3 py-1.5 text-[10.5px] text-white/45 transition hover:border-white/30 hover:text-white/80"
            >
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 12a9 9 0 1 0 3-6.7M3 4v5h5" />
              </svg>
              {t('footer.replayIntro')}
            </button>
          )}
        </div>
      </div>
    </footer>
  )
}
