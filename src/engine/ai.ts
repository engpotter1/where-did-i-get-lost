import { SKILLS, SKILL_BY_ID } from '../data/skills'
import { classify, detectSubject, type Analysis, type Step } from './analyze'
import type { Lang } from '../i18n'

export interface AiConfig {
  enabled: boolean
  provider: 'gemini' | 'openai'
  apiKey: string
  model: string
  baseUrl: string
}

export const DEFAULT_AI: AiConfig = {
  enabled: false,
  provider: 'gemini',
  apiKey: '',
  model: 'gemini-2.0-flash',
  baseUrl: 'https://api.openai.com/v1',
}

function prompt(raw: string, lang: Lang): string {
  const skillList = SKILLS.map((s) => `${s.id}: ${lang === 'ar' ? s.titleAr : s.titleEn}`).join('\n')
  return [
    'You split a solved problem into its solution steps and tag each step with the skill it exercises.',
    'Return STRICT JSON only, no prose, matching:',
    '{"title": string, "statement": string, "steps": [{"text": string, "skill": string}]}',
    'Rules:',
    '- Between 3 and 10 steps, in the order they appear in the solution.',
    '- Keep the mathematical notation exactly as written in the source.',
    '- skill MUST be one id from this list:',
    skillList,
    lang === 'ar'
      ? '- اكتب نص الخطوات بنفس لغة المصدر، ولو المصدر عربي خليك عربي.'
      : '- Keep step text in the language of the source.',
    '',
    'SOLVED PROBLEM:',
    raw.slice(0, 6000),
  ].join('\n')
}

function extractJson(text: string): any {
  const trimmed = text.trim().replace(/^```(?:json)?/i, '').replace(/```$/, '')
  const start = trimmed.indexOf('{')
  const end = trimmed.lastIndexOf('}')
  if (start === -1 || end === -1) throw new Error('no json')
  return JSON.parse(trimmed.slice(start, end + 1))
}

async function callGemini(cfg: AiConfig, raw: string, lang: Lang): Promise<string> {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    cfg.model || 'gemini-2.0-flash'
  )}:generateContent?key=${encodeURIComponent(cfg.apiKey)}`
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ role: 'user', parts: [{ text: prompt(raw, lang) }] }],
      generationConfig: { temperature: 0.2, responseMimeType: 'application/json' },
    }),
  })
  if (!res.ok) throw new Error(`gemini ${res.status}`)
  const data = await res.json()
  const text = data?.candidates?.[0]?.content?.parts?.map((p: any) => p.text).join('') ?? ''
  if (!text) throw new Error('empty')
  return text
}

async function callOpenAI(cfg: AiConfig, raw: string, lang: Lang): Promise<string> {
  const base = (cfg.baseUrl || 'https://api.openai.com/v1').replace(/\/$/, '')
  const res = await fetch(`${base}/chat/completions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${cfg.apiKey}` },
    body: JSON.stringify({
      model: cfg.model || 'gpt-4o-mini',
      temperature: 0.2,
      response_format: { type: 'json_object' },
      messages: [
        { role: 'system', content: 'You return strict JSON only.' },
        { role: 'user', content: prompt(raw, lang) },
      ],
    }),
  })
  if (!res.ok) throw new Error(`openai ${res.status}`)
  const data = await res.json()
  const text = data?.choices?.[0]?.message?.content ?? ''
  if (!text) throw new Error('empty')
  return text
}

export async function analyzeWithAI(raw: string, cfg: AiConfig, lang: Lang): Promise<Analysis> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 25000)
  try {
    const text =
      cfg.provider === 'gemini' ? await callGemini(cfg, raw, lang) : await callOpenAI(cfg, raw, lang)
    const parsed = extractJson(text)
    const rawSteps: { text?: string; skill?: string }[] = Array.isArray(parsed?.steps) ? parsed.steps : []
    const steps: Step[] = rawSteps
      .filter((s) => typeof s?.text === 'string' && s.text.trim().length > 0)
      .slice(0, 12)
      .map((s, i) => {
        const proposed = typeof s.skill === 'string' && SKILL_BY_ID[s.skill] ? s.skill : ''
        const { skillId, confidence } = proposed ? { skillId: proposed, confidence: 1 } : classify(s.text as string)
        return { id: `ai-${i}`, text: (s.text as string).trim(), skillId, confidence }
      })
    if (steps.length < 2) throw new Error('too few steps')
    return {
      title: typeof parsed.title === 'string' && parsed.title.trim() ? parsed.title.trim().slice(0, 90) : 'AI',
      statement: typeof parsed.statement === 'string' ? parsed.statement.trim() : undefined,
      subject: detectSubject(raw),
      steps,
      engine: 'ai',
      warnings: [],
    }
  } finally {
    clearTimeout(timer)
  }
}
