import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { makeT, type Lang } from './i18n'
import Background from './components/Background'
import Header from './components/Header'
import Intro from './components/Intro'
import HeroVisual from './components/HeroVisual'
import PasteCard from './components/PasteCard'
import SampleGrid from './components/SampleGrid'
import HowItWorks from './components/HowItWorks'
import Transparency from './components/Transparency'
import Footer from './components/Footer'
import AnalyzeView from './components/AnalyzeView'
import QuizView, { type AnswerRecord } from './components/QuizView'
import ResultView from './components/ResultView'
import SettingsModal from './components/SettingsModal'
import SkillMap from './components/SkillMap'
import { analysisFromCurated, analysisFromText, findProblemById, skillOf, type Analysis } from './engine/analyze'
import { PROBLEMS } from './data/problems'
import { SKILLS } from './data/skills'
import type { CuratedProblem } from './data/problems'
import { analyzeWithAI, type AiConfig } from './engine/ai'
import {
  clearHistory,
  hasSeenIntro,
  loadAiConfig,
  loadHistory,
  loadLang,
  markIntroSeen,
  markSkill,
  pushHistory,
  saveAiConfig,
  saveLang,
  wipeAll,
  type HistoryEntry,
} from './engine/store'

type View = 'home' | 'analyze' | 'quiz' | 'result'
type Origin = { kind: 'curated'; id: string } | { kind: 'text'; raw: string } | null

const REPO_URL = 'https://github.com/engpotter1/where-did-i-get-lost'

export default function App() {
  const [lang, setLang] = useState<Lang>('ar')
  const [view, setView] = useState<View>('home')
  const [raw, setRaw] = useState('')
  const [origin, setOrigin] = useState<Origin>(null)
  const [analysis, setAnalysis] = useState<Analysis | null>(null)
  const [answers, setAnswers] = useState<AnswerRecord[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [introOpen, setIntroOpen] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [aiCfg, setAiCfg] = useState<AiConfig>(loadAiConfig())
  const [history, setHistory] = useState<HistoryEntry[]>(loadHistory())
  const [toast, setToast] = useState<string | null>(null)
  const firstRender = useRef(true)

  const t = useMemo(() => makeT(lang), [lang])

  useEffect(() => {
    const saved = loadLang()
    if (saved) setLang(saved)
    // The intro plays on every page load; skipping is the visitor's choice only.
    setIntroOpen(true)
  }, [])

  useEffect(() => {
    const html = document.documentElement
    html.lang = lang
    html.dir = lang === 'ar' ? 'rtl' : 'ltr'
    saveLang(lang)
    if (firstRender.current) {
      firstRender.current = false
    }
  }, [lang])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [view])

  function closeIntro() {
    setIntroOpen(false)
    markIntroSeen()
  }

  function toggleLang() {
    const next: Lang = lang === 'ar' ? 'en' : 'ar'
    setLang(next)
    if (origin) {
      if (origin.kind === 'curated') {
        const p = findProblemById(origin.id)
        if (p) setAnalysis(analysisFromCurated(p, next))
      } else {
        setAnalysis(analysisFromText(origin.raw, next))
      }
    }
  }

  async function runAnalysis() {
    const text = raw.trim()
    if (text.length < 24) {
      setError(t('paste.tooShort'))
      return
    }
    setError(null)
    setLoading(true)
    let result: Analysis
    if (aiCfg.enabled && aiCfg.apiKey.trim()) {
      try {
        result = await analyzeWithAI(text, aiCfg, lang)
      } catch {
        result = analysisFromText(text, lang)
        result.warnings = Array.from(new Set([...result.warnings, 'analyze.aiFail']))
      }
    } else {
      result = analysisFromText(text, lang)
    }
    setOrigin({ kind: 'text', raw: text })
    setAnalysis(result)
    setAnswers([])
    setView('analyze')
    setLoading(false)
  }

  function openSample(p: CuratedProblem) {
    setRaw(lang === 'ar' ? `${p.statementAr}\n\n${p.steps.map((s, i) => `${i + 1}. ${s.ar}`).join('\n')}` : `${p.statementEn}\n\n${p.steps.map((s, i) => `${i + 1}. ${s.en}`).join('\n')}`)
    setOrigin({ kind: 'curated', id: p.id })
    setAnalysis(analysisFromCurated(p, lang))
    setAnswers([])
    setView('analyze')
  }

  function finishQuiz(records: AnswerRecord[]) {
    if (!analysis) return
    setAnswers(records)
    const firstWrong = records.find((a) => !a.correct)
    const step = firstWrong ? analysis.steps.find((s) => s.id === firstWrong.stepId) : null
    pushHistory({
      id: `${Date.now()}`,
      at: Date.now(),
      title: analysis.title,
      subject: analysis.subject,
      steps: analysis.steps.length,
      weakSkill: step ? skillOf(step).id : null,
      weakStep: step ? step.text : null,
    })
    setHistory(loadHistory())
    setView('result')
  }

  function retry() {
    setAnswers([])
    setView('quiz')
  }

  function newProblem() {
    setView('home')
    setOrigin(null)
    setAnalysis(null)
    setAnswers([])
    setRaw('')
  }

  function scrollTo(id: string) {
    if (view !== 'home') setView('home')
    window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 120)
  }

  return (
    <div className="grain relative min-h-screen">
      <Background />

      <Header
        lang={lang}
        t={t}
        onToggleLang={toggleLang}
        onSettings={() => setSettingsOpen(true)}
        onHome={() => setView('home')}
        onSamples={() => scrollTo('samples')}
        onHow={() => scrollTo('how')}
      />

      <a
        href="#main"
        className="sr-only rounded-full bg-[#e8b566] px-4 py-2 text-[12px] font-semibold text-black focus:not-sr-only focus:absolute focus:start-4 focus:top-3 focus:z-50"
      >
        {t('misc.skipToContent')}
      </a>

      <main id="main" className="mx-auto w-full max-w-6xl px-5 pb-10 pt-6 sm:px-8">
        <AnimatePresence mode="wait">
          {view === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
            >
              <section className="relative grid items-center gap-14 pb-20 pt-10 lg:grid-cols-[1.18fr_0.82fr] lg:gap-10 lg:pt-16">
                <div
                  aria-hidden
                  className="pointer-events-none absolute -top-24 end-[-8%] h-[520px] w-[520px] rounded-full opacity-70 blur-[90px]"
                  style={{ background: 'radial-gradient(circle, rgba(232,181,102,0.14), transparent 68%)' }}
                />
                <div className="min-w-0">
                  <motion.span
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.15 }}
                    className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#e8b566]/25 bg-[#e8b566]/[0.06] px-3 py-1 text-[9px] uppercase tracking-[0.14em] text-[#e8b566]/90 sm:text-[10px] sm:tracking-[0.18em]"
                  >
                    <span className="h-1 w-1 shrink-0 rounded-full bg-[#e8b566]" />
                    <span className="h-px w-5 bg-[#e8b566]/40" />
                    <span className="truncate">ConstructEd 2026</span>
                    <span className="hidden sm:inline">· Understand &amp; Diagnose</span>
                  </motion.span>

                  <motion.h1
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="font-display mt-6 text-[clamp(30px,4.4vw,50px)] leading-[1.16] tracking-tight text-white"
                  >
                    {t('hero.title1')}
                    <br />
                    <span className="text-gradient">{t('hero.title2')}</span>
                  </motion.h1>

                  <motion.p
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.32 }}
                    className="mt-6 max-w-xl text-[14px] leading-[2] text-white/50"
                  >
                    {t('hero.sub')}
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.45 }}
                    className="mt-6 flex flex-wrap items-center gap-2"
                  >
                    {['hero.chip1', 'hero.chip2', 'hero.chip3'].map((k) => (
                      <span key={k} className="rounded-full border border-white/[0.08] px-2.5 py-1 text-[10.5px] text-white/40">
                        {t(k)}
                      </span>
                    ))}
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.55 }}
                    className="mt-8 flex flex-wrap items-center gap-3"
                  >
                    <button onClick={() => scrollTo('start')} className="focus-ring btn-gold rounded-full px-6 py-3 text-[13px] font-semibold">
                      {t('paste.analyze')}
                    </button>
                    <button onClick={() => scrollTo('how')} className="focus-ring btn-ghost rounded-full px-5 py-3 text-[12.5px]">
                      {t('hero.cta2')}
                    </button>
                  </motion.div>

                  <motion.dl
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.7 }}
                    className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-white/[0.06] pt-5"
                  >
                    {[
                      { n: String(PROBLEMS.length), ar: 'مسائل محلولة جاهزة', en: 'solved problems' },
                      { n: String(SKILLS.length), ar: 'مهارة في بنك التشخيص', en: 'skills in the bank' },
                      { n: '0', ar: 'مفتاح API مطلوب', en: 'API keys needed' },
                    ].map((item) => (
                      <div key={item.n} className="flex items-baseline gap-2">
                        <dt className="mono text-[19px] text-[#e8b566]">{item.n}</dt>
                        <dd className="text-[10.5px] leading-tight text-white/35">{lang === 'ar' ? item.ar : item.en}</dd>
                      </div>
                    ))}
                  </motion.dl>
                </div>

                <HeroVisual lang={lang} t={t} />
              </section>

              <div className="space-y-20">
                <PasteCard
                  lang={lang}
                  t={t}
                  value={raw}
                  onChange={setRaw}
                  onAnalyze={runAnalysis}
                  onSample={openSample}
                  loading={loading}
                  error={error}
                />

                <SampleGrid lang={lang} t={t} onOpen={openSample} />

                <HowItWorks t={t} />

                <Transparency t={t} />

                <SkillMap lang={lang} t={t} />

                {history.length > 0 && (
                  <section>
                    <div className="mb-4 flex items-center justify-between">
                      <h2 className="font-display text-xl text-white">{t('history.title')}</h2>
                      <button
                        onClick={() => {
                          clearHistory()
                          setHistory([])
                          setToast(null)
                        }}
                        className="text-[11px] text-white/30 hover:text-white/60"
                      >
                        {t('history.clear')}
                      </button>
                    </div>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {history.slice(0, 6).map((h) => (
                        <div key={h.id} className="glass-soft flex items-center justify-between gap-3 rounded-xl px-4 py-3">
                          <div className="min-w-0">
                            <p className="truncate text-[12px] text-white/75">{h.title}</p>
                            <p className="mono mt-0.5 truncate text-[10px] text-white/30">
                              {new Date(h.at).toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB')} · {h.steps} {t('samples.steps')}
                            </p>
                          </div>
                          <span className="shrink-0 rounded-full border border-[#f97362]/25 px-2 py-0.5 text-[9.5px] text-[#f97362]/80">
                            {h.weakSkill ? t('history.weak') : t('history.allRight')}
                          </span>
                        </div>
                      ))}
                    </div>
                  </section>
                )}
              </div>

              <Footer t={t} repoUrl={REPO_URL} onReplayIntro={() => setIntroOpen(true)} />
            </motion.div>
          )}

          {view === 'analyze' && analysis && (
            <AnalyzeView key="analyze" analysis={analysis} lang={lang} t={t} onStart={() => setView('quiz')} onBack={newProblem} />
          )}

          {view === 'quiz' && analysis && (
            <QuizView key="quiz" analysis={analysis} lang={lang} t={t} onFinish={finishQuiz} onBack={() => setView('analyze')} />
          )}

          {view === 'result' && analysis && (
            <ResultView
              key="result"
              analysis={analysis}
              answers={answers}
              lang={lang}
              t={t}
              onRetry={retry}
              onNew={newProblem}
              onGraded={(skillId, got) => {
                markSkill(skillId, got ? 'ok' : 'practising')
                setToast(got ? 'exercise.gotItMsg' : 'exercise.notYetMsg')
              }}
            />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="fixed bottom-6 start-1/2 z-50 -translate-x-1/2 rounded-full border border-white/10 bg-[#0d1220]/95 px-5 py-2.5 text-[12px] text-white/70 shadow-2xl backdrop-blur"
              onAnimationComplete={() => window.setTimeout(() => setToast(null), 2600)}
            >
              {t(toast)}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Intro open={introOpen} lang={lang} t={t} onDone={closeIntro} />

      <SettingsModal
        open={settingsOpen}
        lang={lang}
        t={t}
        cfg={aiCfg}
        onClose={() => setSettingsOpen(false)}
        onSave={(cfg) => {
          setAiCfg(cfg)
          saveAiConfig(cfg)
        }}
        onWipe={() => {
          wipeAll()
          setHistory([])
          setAiCfg(loadAiConfig())
        }}
      />
    </div>
  )
}
