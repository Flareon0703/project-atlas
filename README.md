# Project Atlas

**Small steps. Huge knowledge.**

Project Atlas is a free UK learning platform for England, Wales, Scotland and Northern Ireland, from Key Stage 1 to post-16. It runs fully in the browser. There are no accounts, no subscriptions and no paid features.

Live site: https://flareon0703.github.io/project-atlas/

## What is in Atlas

- **Account-free onboarding with Tavi the Otter**: choose a nation, year or stage, subjects, goals and meet your tutors. Settings and progress stay in this browser.
- **Duolingo-style learning paths**: subject path, topics, lessons, checkpoints and boosters. Lessons unlock in order, and completed lessons can be revisited.
- **Complete lessons**: tutor introduction, explanations, worked examples, interactive widgets, practice questions, recap, auto-marked feedback and XP.
- **Assessments**: topic checkpoints, boosters, quick quiz, revision quiz, practice, diagnostic and mock exams.
- **Revision Centre with Quill the Hedgehog**: spaced-repetition flashcards, mistakes practice, study planner and revision sessions.
- **22 original animal tutors** with original SVG artwork, 8 expressions, animations and per-character text-to-speech voices using the browser's Web Speech API.
- **Atlas Tutor**: an offline helper that answers only from the current lesson. You can optionally connect your own free AI key (OpenAI-compatible provider or Google Gemini); replies are labelled as AI-generated.
- **Study tools**: learning dictionary from lesson vocabulary, formula library, atom explorer, timeline, writing workshop and notes.
- **Gamification**: XP, levels, streaks, badges and daily challenges (without punishment mechanics).
- **Accessibility options**: text size, easy-read font (Atkinson Hyperlegible), high contrast, reduced motion, keyboard access and skip link.
- **Content Studio**: local-passphrase gate, curriculum coverage tracker, review workflow and content-pack export.
- **Data control**: automatic local saving (IndexedDB with fallback), Export My Data, Import My Data and reset.

## Technology

- TypeScript, React 19, React Router 7 (`HashRouter`), Vite 8
- Plain CSS with design tokens, Fontsource fonts (Fredoka, Nunito, Atkinson Hyperlegible)
- Vitest for unit and content tests
- No backend, no analytics, no third-party scripts

## Quick start

```bash
npm install
npm run dev       # http://127.0.0.1:5173
npm test          # 9 test files, runs all unit and content checks
npm run build     # typecheck then production build in dist/
npm run preview   # serve the production build locally
```

Requires Node 22 or newer (tested on Node 26).

## Project structure

```
src/
  ai/           offline Atlas Tutor and optional user-key providers
  assessment/   question types, marking, sessions
  components/   layout, characters, lesson blocks, UI primitives
  content/      curriculum catalogue (courses, topics, lessons, questions)
  curriculum/   types, catalogue helpers, coverage calculations, progress rules
  data/         nations, subjects, tutors, specifications, study-tool data
  gamification/ XP, levels, streaks, achievements
  lib/          dates, speech formatting, utilities
  pages/        route pages and their CSS
  revision/     spaced-repetition scheduler and revision planner
  speech/       speech engine, voice choice and React hooks
  state/        local store and actions
  storage/      IndexedDB/localStorage/memory adapters, export and import
  styles/       design tokens, base styles, shared component styles
docs/           project documentation (see below)
public/         static assets (original illustrations, favicon, manifest)
.github/workflows/deploy.yml   GitHub Pages deployment
```

## Documentation

- [Project progress](docs/PROJECT_PROGRESS.md)
- [Curriculum coverage](docs/CURRICULUM_COVERAGE.md)
- [Testing report](docs/TESTING.md)
- [Accessibility](docs/ACCESSIBILITY.md)
- [Privacy](docs/PRIVACY.md)
- [Security](docs/SECURITY.md)
- [Licensing](docs/LICENSING.md)
- [Deployment](docs/DEPLOYMENT.md)

## Honest status

Atlas maps 208 courses across the four nations. All 208 courses now have published lessons: 528 topics, 567 lessons and 7,156 questions. The 37 original courses keep their full lessons; the other 171 mapped-only courses (360 topics) were given new lessons in December 2026, with one lesson per topic. Every lesson is still at "Published" and needs human subject review. Coverage is never presented as verified when it is not. See [docs/CURRICULUM_COVERAGE.md](docs/CURRICULUM_COVERAGE.md).
