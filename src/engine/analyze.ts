import { SKILLS, SKILL_BY_ID, FALLBACK_SKILL, type Skill, type Domain } from '../data/skills'
import { PROBLEMS, type CuratedProblem, type Subject } from '../data/problems'
import type { Lang } from '../i18n'

export interface Step {
  id: string
  text: string
  skillId: string
  confidence: number
  noteAr?: string
  noteEn?: string
}

export interface Analysis {
  title: string
  statement?: string
  subject: Subject | 'general'
  steps: Step[]
  engine: 'local' | 'ai'
  warnings: string[]
  source?: string
}

export interface QuestionOption {
  id: string
  text: string
  correct: boolean
}

export interface Question {
  stepId: string
  prompt: string
  options: QuestionOption[]
}

/* ------------------------------------------------------------------ */
/* deterministic randomness so a problem always asks the same thing    */
/* ------------------------------------------------------------------ */

function hash(str: string): number {
  let h = 2166136261
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

function mulberry32(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function shuffled<T>(items: T[], rnd: () => number): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

/* ------------------------------------------------------------------ */
/* subject detection                                                   */
/* ------------------------------------------------------------------ */

const SUBJECT_HINTS: { subject: Subject; weight: number; re: RegExp }[] = [
  { subject: 'code', weight: 3, re: /\b(def |return|for |while |print\(|import )/i },
  { subject: 'code', weight: 2, re: /(\[\]|range\(|len\(|\.append\()/ },
  { subject: 'chem', weight: 3, re: /(mol|molar|مول|ستوكيومتري|CO₂|H₂O|CH₄|→)/i },
  { subject: 'physics', weight: 2, re: /(m\/s²|m\/s\b|kg\b|Ω|جول|نيوتن|عجلة|تسارع|سرعة|كتلة|قوة|مسافة|فولت)/i },
  { subject: 'math', weight: 2, re: /(∫|dy\/dx|d\/dx|مشتقة|تكامل|اشتق|x²|x\^|sin|cos|tan|معادلة)/i },
]

export function detectSubject(text: string): Subject | 'general' {
  const scores: Record<string, number> = { math: 0, physics: 0, chem: 0, code: 0 }
  for (const h of SUBJECT_HINTS) {
    const matches = text.match(new RegExp(h.re.source, 'gi'))
    if (matches) scores[h.subject] += matches.length * h.weight
  }
  const best = Object.entries(scores).sort((a, b) => b[1] - a[1])[0]
  return best && best[1] > 0 ? (best[0] as Subject) : 'general'
}

/* ------------------------------------------------------------------ */
/* step segmentation                                                   */
/* ------------------------------------------------------------------ */

const SOLUTION_MARKER = /^(?:solution|answer|steps?|الحل|الإجابة|الاجابة|خطوات الحل)\s*[:：]?\s*$/i
const STATEMENT_START = /^(?:find|compute|evaluate|solve|calculate|prove|determine|احسب|أوجد|اوجد|حل|اثبت|أثبت|اوجد|قارن|اشرح)\b/i
const STEP_MARKER =
  /^\s*(?:\(?(?<n>\d{1,2})[\.\)\-:]\s+|(?:step|الخطوة|خطوة)\s*\d+\s*[:：\-]?\s*|[-•*–—]\s+)/i
const CONTINUATION_TAIL = /[,،+×·=<>≈→-]\s*$/
const CONTINUATION_HEAD = /^(?:=|\+|-|×|·|and |ثم |بالتالي|إذن |اذن |so |then )/i

function cleanStep(raw: string): string {
  return raw
    .replace(/^\s*(?:\(?(?:\d{1,2})[\.\)\-:]\s+|(?:step|الخطوة|خطوة)\s*\d+\s*[:：\-]?\s*|[-•*–—]\s+)/i, '')
    .replace(/^\s*(?:=>|→|>>)\s*/, '')
    .replace(/\s+/g, ' ')
    .trim()
}

export function segmentSteps(raw: string, subject?: Subject | 'general'): { statement?: string; steps: string[] } {
  const subj = subject ?? detectSubject(raw)
  const isCode = subj === 'code'
  const text = raw.replace(/\r\n?/g, '\n').replace(/\t/g, '    ').replace(/\u200b/g, '')
  const lines = text
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l.length > 0)

  if (lines.length === 0) return { steps: [] }

  // Split off a problem statement when the text clearly starts with one.
  let statement: string | undefined
  let body = lines
  const markerIdx = lines.findIndex((l) => SOLUTION_MARKER.test(l))
  if (markerIdx >= 0) {
    statement = lines.slice(0, markerIdx).join(' ').trim() || undefined
    body = lines.slice(markerIdx + 1)
  } else if (lines.length >= 3) {
    const first = lines[0]
    const looksLikeStatement =
      /[?؟]\s*$/.test(first) || (STATEMENT_START.test(first) && !STEP_MARKER.test(first) && first.length > 18)
    if (looksLikeStatement) {
      statement = first
      body = lines.slice(1)
    }
  }

  const marked = body.filter((l) => STEP_MARKER.test(l)).length
  let steps: string[] = []

  if (marked >= 2) {
    // numbered / bulleted solution: one step per marker, continuations appended
    for (const line of body) {
      if (STEP_MARKER.test(line)) {
        steps.push(line)
      } else if (steps.length > 0) {
        const prev = steps[steps.length - 1]
        const joins = CONTINUATION_TAIL.test(prev) || CONTINUATION_HEAD.test(line) || line.length < 24
        steps[steps.length - 1] = joins ? `${prev} ${line}` : prev
        if (!joins) steps.push(line)
      } else {
        steps.push(line)
      }
    }
  } else if (isCode) {
    // code: one line is one step; only braces and blank lines fold away
    steps = body.filter((l) => !/^[{}()\[\];]+$/.test(l))
  } else if (body.length === 2 && body[0].length >= 18 && body[1].length >= 18) {
    // a two-line solution is still two steps
    steps = body
  } else if (body.length >= 3) {
    // line-per-step solution
    for (const line of body) {
      if (steps.length === 0) {
        steps.push(line)
        continue
      }
      const prev = steps[steps.length - 1]
      const joins = CONTINUATION_TAIL.test(prev) || CONTINUATION_HEAD.test(line)
      if (joins) steps[steps.length - 1] = `${prev} ${line}`
      else steps.push(line)
    }
  } else {
    // one paragraph: split on sentence boundaries
    const joined = body.join(' ')
    steps = joined
      .split(/(?<=[.؟!;])\s+(?=[A-Za-z\u0600-\u06FF(])|\n+/)
      .map((s) => s.trim())
      .filter(Boolean)
  }

  if (!isCode) {
    steps = steps
      .map(cleanStep)
      .filter((s) => s.replace(/[^\p{L}\p{N}]/gu, '').length >= 3)
  }

  // fold tiny fragments into the previous step (code lines are short on purpose)
  const merged: string[] = []
  for (const s of steps) {
    if (merged.length > 0 && !isCode && s.length < 14) {
      merged[merged.length - 1] = `${merged[merged.length - 1]} ${s}`
    } else {
      merged.push(s)
    }
  }

  return { statement, steps: merged.slice(0, 14) }
}

/* ------------------------------------------------------------------ */
/* skill classification                                                */
/* ------------------------------------------------------------------ */

const GENERIC_SKILLS = new Set(['read-given', 'calculation', 'finalize', 'simplify'])

export function classify(text: string): { skillId: string; confidence: number } {
  const scores = new Map<string, number>()
  for (const skill of SKILLS) {
    let score = 0
    for (const src of skill.detect) {
      try {
        const re = new RegExp(src, 'i')
        if (re.test(text)) score += 1
      } catch {
        /* ignore a malformed pattern */
      }
    }
    if (score > 0) scores.set(skill.id, score)
  }
  if (scores.size === 0) return { skillId: FALLBACK_SKILL.id, confidence: 0 }

  const ordered = [...scores.entries()].sort((a, b) => {
    if (b[1] !== a[1]) return b[1] - a[1]
    // a tie goes to the specific skill, not the generic catch-all
    return Number(GENERIC_SKILLS.has(a[0])) - Number(GENERIC_SKILLS.has(b[0]))
  })
  const [id, score] = ordered[0]
  // one clear match is a real signal, not a guess
  return { skillId: id, confidence: score >= 2 ? 1 : 0.5 }
}

/* ------------------------------------------------------------------ */
/* analysis builders                                                   */
/* ------------------------------------------------------------------ */

export function analysisFromCurated(p: CuratedProblem, lang: Lang): Analysis {
  return {
    title: lang === 'ar' ? p.titleAr : p.titleEn,
    statement: lang === 'ar' ? p.statementAr : p.statementEn,
    subject: p.subject,
    engine: 'local',
    warnings: [],
    source: lang === 'ar' ? p.sourceAr : p.sourceEn,
    steps: p.steps.map((s, i) => ({
      id: `${p.id}-${i}`,
      text: lang === 'ar' ? s.ar : s.en,
      skillId: s.skill,
      confidence: 1,
      noteAr: s.noteAr,
      noteEn: s.noteEn,
    })),
  }
}

export function analysisFromText(raw: string, lang: Lang): Analysis {
  const subject = detectSubject(raw)
  const { statement, steps } = segmentSteps(raw, subject)
  const warnings: string[] = []
  if (steps.length < 2) warnings.push('analyze.warn1')

  const tagged: Step[] = steps.map((text, i) => {
    const { skillId, confidence } = classify(text)
    if (confidence < 0.34) warnings.push('analyze.warn2')
    return { id: `pasted-${i}`, text, skillId, confidence }
  })

  const unique = Array.from(new Set(warnings))

  return {
    title: statement ? statement.slice(0, 90) : lang === 'ar' ? 'مسألتك' : 'Your problem',
    statement,
    subject,
    steps: tagged,
    engine: 'local',
    warnings: unique,
  }
}

export function findProblemById(id: string): CuratedProblem | undefined {
  return PROBLEMS.find((p) => p.id === id)
}

/* ------------------------------------------------------------------ */
/* questions                                                           */
/* ------------------------------------------------------------------ */

export function skillOf(step: Step): Skill {
  return SKILL_BY_ID[step.skillId] ?? FALLBACK_SKILL
}

export function buildQuestions(steps: Step[], lang: Lang): Question[] {
  return steps.map((step) => {
    const correct = skillOf(step)
    const rnd = mulberry32(hash(step.text + step.id))
    const sameDomain = SKILLS.filter((s) => s.id !== correct.id && s.domain === correct.domain)
    const others = SKILLS.filter((s) => s.id !== correct.id && s.domain !== correct.domain)
    const pool = shuffled([...sameDomain, ...others], rnd)
    const distractors: Skill[] = []
    for (const candidate of pool) {
      if (distractors.length >= 3) break
      if (distractors.some((d) => d.id === candidate.id)) continue
      distractors.push(candidate)
    }
    const options = shuffled(
      [
        { id: correct.id, text: lang === 'ar' ? correct.actionAr : correct.actionEn, correct: true },
        ...distractors.map((d) => ({ id: d.id, text: lang === 'ar' ? d.actionAr : d.actionEn, correct: false })),
      ],
      rnd
    )
    return {
      stepId: step.id,
      prompt: lang === 'ar' ? 'الخطوة دي بتعمل إيه؟' : 'What does this step do?',
      options,
    }
  })
}

/* ------------------------------------------------------------------ */
/* margin note                                                         */
/* ------------------------------------------------------------------ */

export interface MarginNote {
  title: string
  action: string
  why: string
  lesson: string[]
  mistake: string
  note?: string
}

export function marginFor(step: Step, lang: Lang): MarginNote {
  const skill = skillOf(step)
  const custom = lang === 'ar' ? step.noteAr : step.noteEn
  return {
    title: lang === 'ar' ? skill.titleAr : skill.titleEn,
    action: lang === 'ar' ? skill.actionAr : skill.actionEn,
    why: lang === 'ar' ? skill.whyAr : skill.whyEn,
    lesson: lang === 'ar' ? skill.lessonAr : skill.lessonEn,
    mistake: lang === 'ar' ? skill.mistakeAr : skill.mistakeEn,
    note: custom,
  }
}

export function exerciseFor(step: Step, lang: Lang) {
  const skill = skillOf(step)
  return lang === 'ar'
    ? { q: skill.ex.qAr, a: skill.ex.aAr, hint: skill.ex.hintAr }
    : { q: skill.ex.qEn, a: skill.ex.aEn, hint: skill.ex.hintEn }
}

export const DOMAIN_LABEL: Record<Domain, { ar: string; en: string }> = {
  math: { ar: 'رياضة', en: 'Math' },
  physics: { ar: 'فيزياء', en: 'Physics' },
  chem: { ar: 'كيمياء', en: 'Chemistry' },
  code: { ar: 'برمجة', en: 'Code' },
  general: { ar: 'أساسيات', en: 'Fundamentals' },
}
