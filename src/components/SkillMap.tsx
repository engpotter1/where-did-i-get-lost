import { SKILLS } from '../data/skills'
import { DOMAIN_LABEL } from '../engine/analyze'
import { loadSkillMap, type SkillState } from '../engine/store'
import type { Lang, T } from '../i18n'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const STATE_LABEL: Record<SkillState, { ar: string; en: string }> = {
  ok: { ar: 'تمام', en: 'clear' },
  practising: { ar: 'بتحاول', en: 'practising' },
  gap: { ar: 'فجوة', en: 'gap' },
}

export default function SkillMap({ lang, t }: { lang: Lang; t: T }) {
  const map = loadSkillMap()
  const touched = SKILLS.filter((s) => map[s.id])
  if (touched.length === 0) return null

  const domains = Array.from(new Set(touched.map((s) => s.domain)))

  return (
    <section>
      <SectionHeading index="04" label="your skills" title={t('skills.title')} sub={t('skills.sub')} />
      <Reveal>
        <div className="glass-soft rounded-2xl p-4 sm:p-5">
          <div className="space-y-4">
            {domains.map((domain) => (
              <div key={domain}>
                <p className="mb-2 text-[10px] uppercase tracking-[0.18em] text-white/30">{DOMAIN_LABEL[domain][lang]}</p>
                <div className="flex flex-wrap gap-1.5">
                  {touched
                    .filter((s) => s.domain === domain)
                    .map((s) => {
                      const state = map[s.id]
                      return (
                        <span
                          key={s.id}
                          title={STATE_LABEL[state][lang]}
                          className={[
                            'flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10.5px]',
                            state === 'ok'
                              ? 'border-[#6ee7b7]/30 bg-[#6ee7b7]/[0.07] text-[#a7f3d0]'
                              : state === 'practising'
                              ? 'border-[#e8b566]/30 bg-[#e8b566]/[0.07] text-[#f5d7a3]'
                              : 'border-[#f97362]/30 bg-[#f97362]/[0.07] text-[#ffb4a8]',
                          ].join(' ')}
                        >
                          <span
                            className={[
                              'h-1.5 w-1.5 rounded-full',
                              state === 'ok' ? 'bg-[#6ee7b7]' : state === 'practising' ? 'bg-[#e8b566]' : 'bg-[#f97362]',
                            ].join(' ')}
                          />
                          {lang === 'ar' ? s.titleAr : s.titleEn}
                        </span>
                      )
                    })}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 border-t border-white/[0.06] pt-3 text-[10.5px] text-white/30">{t('skills.legend')}</p>
        </div>
      </Reveal>
    </section>
  )
}
