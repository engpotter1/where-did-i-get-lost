import type { AiConfig } from './ai'
import { DEFAULT_AI } from './ai'

const K = {
  settings: 'wdigl.settings.v1',
  history: 'wdigl.history.v1',
  lang: 'wdigl.lang.v1',
  intro: 'wdigl.intro.v1',
  skills: 'wdigl.skills.v1',
}

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* storage full or blocked: the app still works, it just forgets */
  }
}

export function loadAiConfig(): AiConfig {
  return { ...DEFAULT_AI, ...read<Partial<AiConfig>>(K.settings, {}) }
}

export function saveAiConfig(cfg: AiConfig) {
  write(K.settings, cfg)
}

export function loadLang(): 'ar' | 'en' | null {
  const v = read<string | null>(K.lang, null)
  return v === 'ar' || v === 'en' ? v : null
}

export function saveLang(lang: 'ar' | 'en') {
  write(K.lang, lang)
}

export function hasSeenIntro(): boolean {
  return read<boolean>(K.intro, false) === true
}

export function markIntroSeen() {
  write(K.intro, true)
}

export interface HistoryEntry {
  id: string
  at: number
  title: string
  subject: string
  steps: number
  weakSkill: string | null
  weakStep: string | null
}

export function loadHistory(): HistoryEntry[] {
  const list = read<HistoryEntry[]>(K.history, [])
  return Array.isArray(list) ? list.slice(0, 12) : []
}

export function pushHistory(entry: HistoryEntry) {
  const list = loadHistory().filter((e) => !(e.title === entry.title && e.weakSkill === entry.weakSkill))
  write(K.history, [entry, ...list].slice(0, 12))
}

export function clearHistory() {
  write(K.history, [])
}

export type SkillState = 'ok' | 'practising' | 'gap'

export function loadSkillMap(): Record<string, SkillState> {
  return read<Record<string, SkillState>>(K.skills, {})
}

export function markSkill(skillId: string, state: SkillState) {
  const map = loadSkillMap()
  map[skillId] = state
  write(K.skills, map)
}

export function wipeAll() {
  Object.values(K).forEach((key) => {
    try {
      localStorage.removeItem(key)
    } catch {
      /* ignore */
    }
  })
}
