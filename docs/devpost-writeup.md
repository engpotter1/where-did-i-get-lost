# Where Did I Get Lost?

### Paste a solved problem. We tell you the exact step where your understanding breaks.

**Track:** Understand and Diagnose · **Team:** Hamza Elsayed Abdo Nashy, Hady Nasr Said Abu Ahmed

---

## The problem

Students study from solved problems. They read a worked solution line by line, nod, and then freeze on the exam — because a correct final answer hides the step where understanding actually broke. When you ask a student "what didn't you understand?", they usually can't tell you. They know the answer is wrong; they don't know *which line* stopped making sense.

Grades measure the output. Nothing measures the step.

## What it does

1. **Paste a solved problem** (or upload a `.txt` / `.md` file, or open one of eight ready problems: calculus, limits, integration, physics, chemistry, Python).
2. **The engine splits it into solution steps** and tags each step with the skill it exercises.
3. **One short question per step:** "What does this step do?" Multiple choice. Never "compute this."
4. **The first step you can't explain is your gap.** A handwritten-style margin note appears next to that line and explains *that one step* — in Egyptian Arabic (or English), with three short rules and the classic mistake.
5. **A small exercise on the same skill**, self-graded, so the idea lands.
6. **A step map and a local history** show the shape of your gaps over time.

## Why this is diagnosis, not a quiz

- The questions ask about the **purpose** of a step, not its arithmetic. A student can compute a derivative correctly and still fail "what does this line do?" — that gap is exactly the signal we want, and a normal quiz can't see it.
- **Only the first gap gets taught.** One thing at a time, in the margin, in the student's own language.
- Diagnosis is expressed in **skills, not scores**: the output is "you're missing the chain rule", not "60%". The unit of feedback is something a student can actually go and practise.

## How we built it

- **Stack:** React + Vite + TypeScript + Tailwind CSS + framer-motion. No backend, no database, no accounts.
- **Local analysis engine (the core):** a segmentation cascade (numbered markers → line-per-step → sentence boundaries) → skill classification with regex + keyword rules in Arabic and English → deterministic question generation. Distractors are drawn from the same subject domain and phrased as actions, so options are plausible but distinguishable. A seeded PRNG means the same problem always asks the same questions.
- **A hand-written skill bank:** 32 skills, each with a name, a "what this step does" action, why it matters, three rules, the common mistake, and an exercise — in both Arabic and English. This is what makes the feedback specific.
- **Curated content:** eight real textbook-style problems with worked solutions written step by step, and every step's skill tagged explicitly (not inferred), plus margin notes where a real teacher would put one.
- **Optional AI:** the user can add their own Gemini or OpenAI-compatible key in Settings. A strict-JSON prompt returns steps and skills; if the call fails for any reason the app falls back to the local engine and says so in the UI.
- **Privacy by default:** everything (problems, results, history, key) lives in `localStorage` on the student's device, and one button wipes it.

## Honest limits

- The local engine is **rules, not a model**. On messy pasted text it can mis-tag a step. The UI marks low-confidence tags with a "?" and warns instead of pretending.
- Margin notes are **skill-level templates** (plus hand-written notes on the curated problems). They are not per-step generated text unless the student adds an AI key.
- Eight curated problems is a demo, not a curriculum. Splitting arbitrary textbook pages is the next hard problem.

## Challenges

- **Step segmentation** was the real work: solutions arrive as numbered lists, bullet lines, one long paragraph, or code. We ended up with a cascade plus an honest fallback ("put each step on its own line") rather than a fake-smart splitter.
- **Writing questions a human can answer but a guesser can't** — distractors had to come from the same domain, otherwise the answer is obvious from vocabulary alone.
- **Bilingual RTL:** mathematics must stay left-to-right inside right-to-left Arabic text, and the whole layout has to mirror without breaking. We tested both languages on a 390 px phone and a 1440 px laptop.

## What's next

- A larger skill bank and more subjects (algebra, circuits, organic chemistry).
- Per-step AI explanations when a key is available, with the local engine as the always-working baseline.
- A teacher view that aggregates gaps across a class, so instruction can target the step most students miss.
- Exporting a short study plan from the gaps.

## Built with

`react` · `vite` · `typescript` · `tailwindcss` · `framer-motion` · `localStorage`

---

## AI disclosure

We want this to be exact, because the hackathon asks for it.

**What AI did:** the application code, the bilingual interface copy, the first draft of the 30-skill bank, and the demo video script were produced with an AI coding assistant (Claude Code). The assistant also wrote the curated worked solutions and the regex rules used by the local engine.

**What we did as humans:** [Hamza] set the product idea and its constraints — diagnosis over grading, no API cost, Egyptian Arabic as the primary language, no server — directed the visual design and the intro, decided what counts as a "skill", reviewed and corrected the explanations and the worked solutions, tested the app on a phone and a laptop, and recorded the demo.

**Hady Nashy** tested the app, gave feedback, contributed ideas and features, and worked on the demo video.

**What is not AI at runtime:** the shipped tool runs with no model and no API key. Every question, explanation and exercise is generated by rules and a hand-written bank that live in the repository. The AI key in Settings is optional and off by default.

---

## Demo

- Prototype: https://where-did-i-get-lost.vercel.app/
- Mirror (same build): https://engpotter1.github.io/where-did-i-get-lost/
- Demo video (1 min 48 s, no audio — captioned walkthrough of the real app): https://engpotter1.github.io/where-did-i-get-lost/demo.mp4
- Source code: https://github.com/engpotter1/where-did-i-get-lost
