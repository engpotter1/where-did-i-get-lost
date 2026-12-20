# Where Did I Get Lost? · فين توهت؟

A diagnosis tool for students: paste a **solved** problem, answer one short question per solution step ("what does this step do?"), and the first step you can't explain is your exact gap. That one step gets a handwritten-style margin note in Egyptian Arabic (or English) and a small drill on the same skill.

Built for **ConstructEd 2026** (track: Understand and Diagnose) by Hamza Elsayed Abdo Nashy and Hady Nasr Said Abu Ahmed.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # static build in dist/
npm run preview
```

No environment variables, no backend, no API key required.

## How it works

- `src/engine/analyze.ts` — step segmentation (markers → line-per-step → sentences), skill classification (regex + keywords, AR/EN), deterministic question generation with domain-aware distractors, margin-note and exercise lookup.
- `src/data/skills.ts` — the 25-skill bank: action, why it matters, three rules, common mistake, exercise, detection patterns, in both languages.
- `src/data/problems.ts` — five curated problems (calculus ×2, physics, chemistry, Python) with every step's skill tagged by hand.
- `src/engine/ai.ts` — optional Gemini / OpenAI-compatible analysis. Any failure falls back to the local engine and says so in the UI.
- `src/engine/store.ts` — localStorage only: settings, history, skill map. One button wipes it.
- `src/components/` — intro, hero, paste card, analyze, quiz, margin note, exercise, result, settings.

## Honesty notes

- The default engine is rules, not a model. Low-confidence skill tags are marked with "?" in the UI.
- Margin notes are skill-level templates; the curated problems also carry hand-written notes.
- The optional AI key is stored in the browser only and is off by default.

## License

Private project. Source is not published.
