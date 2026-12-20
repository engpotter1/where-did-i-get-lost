import type { T } from '../i18n'

export default function Footer({ t, repoUrl }: { t: T; repoUrl?: string }) {
  return (
    <footer className="mt-20 border-t border-white/[0.06] py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 sm:px-8">
        <div className="flex flex-col gap-1">
          <p className="text-[12px] text-white/55">{t('footer.team')}</p>
          <p className="text-[11px] text-white/30">{t('footer.built')}</p>
        </div>
        <p className="max-w-2xl text-[11px] leading-relaxed text-white/30">{t('footer.ai')}</p>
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
      </div>
    </footer>
  )
}
