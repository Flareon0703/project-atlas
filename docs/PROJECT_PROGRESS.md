# Project progress

Last updated: 26 December 2026. Content version: `2026.12.25`.

## Completed work

- **Platform shell**: Vite 8 + React 19 + TypeScript, hash-based routing so deep links work on static hosting, responsive layout, original illustrations and tutor artwork.
- **Onboarding**: welcome, discover, nation, year/stage, subjects, goals, meet tutors, finish. No account needed. Returning learners go straight to the dashboard.
- **Curriculum catalogue**: 208 courses across England, Wales, Scotland and Northern Ireland, 528 topics with objectives, strands, year hints, specifications and sources. Specifications registered in `src/data/specs.ts`.
- **Learning engine**: subject paths, ordered lessons, checkpoints, boosters, retries, hints, explanations and auto-marked question types (multiple choice, multi-select, true/false, matching, ordering, fill-in-the-blank, numeric, written and extended answers). A lesson can only be completed after every question in it has been answered, and skipped questions never earn credit (`src/assessment/lessonScore.ts`).
- **Published content**: 208 courses, 528 topics, 567 lessons and 7,156 questions. Every course has lessons for every topic. The 37 courses that had lessons before keep their original lessons; the other 171 courses and 360 mapped-only topics were given one lesson each in December 2026. See [CURRICULUM_COVERAGE.md](CURRICULUM_COVERAGE.md).
- **Content expansion (26 December 2026)**: added lessons for all remaining mapped-only courses and topics across all four nations in `src/content/expansions/exp-*.ts` (33 files). Each new topic has a four-page lesson (teach, example, practice, quiz), two flashcards, two or three vocabulary terms, a four-question checkpoint and a two-question booster: 12 questions per topic, 360 topics, 4,320 new questions. `applyExpansions()` in `src/content/expansions/index.ts` replaces the mapped-only skeleton topics when the catalogue loads. Totals rose from 37 courses with lessons and 207 lessons to 208 courses with lessons and 567 lessons. Multiple-choice and multi-select options in the expansion topics are shuffled deterministically by question id when the catalogue loads, so correct answers are spread evenly across the four option positions (374 / 421 / 346 / 338 across 1,479 MCQs after the shuffle).
- **Revision Centre**: spaced-repetition flashcards, due cards, mistakes practice, revision planner, revision sessions, quick quiz, revision quiz, practice, diagnostic and mock exams.
- **Tutors and speech**: 22 original animal tutors with 8 expressions, animations, per-tutor voice hints and overrides, three voice modes and sentence-by-sentence speech with captions. Speech is never required: every line is text.
- **Offline Atlas Tutor**: answers from the current lesson (explain, hint, practice, study plan, chat). Optional user-key AI providers (OpenAI-compatible and Google Gemini) with clear labels and automatic fallback.
- **Study tools**: learning dictionary, formula library, atom explorer, timeline explorer, writing workshop and notes.
- **Gamification**: XP, levels, streaks, badges, challenges and celebrations.
- **Local data**: IndexedDB storage with localStorage and memory fallback, autosave, export, import, reset, curriculum settings.
- **Content Studio**: local passphrase gate (SHA-256 hash stored locally), coverage tracker, review workflow with eight verification statuses, content-pack export and editor guide.
- **Documentation**: this folder plus README.
- **Deployment**: published on GitHub Pages at https://flareon0703.github.io/project-atlas/ by the `Deploy to GitHub Pages` workflow, which runs `npm ci`, `npm test` and `npm run build` for every push to `main`. The live About page shows the same figures as the catalogue (208 courses, 208 with lessons, 567 lessons, 7,156 questions). Onboarding was completed end to end on an earlier live build, and a lesson loaded with no console errors.
- **Audit pass (25 December 2026)**: fixed lesson completion integrity (Finish is blocked until all questions are answered; skipped questions never score), the lesson player now remounts for each lesson so the completion screen and answers never carry over to the next lesson, mobile tutor-button offset, tutor panel keyboard focus and Escape close, tutor count shown as 22 everywhere, honest review-status wording in About/Profile/Studio and docs, and added a content test that forbids mapped-only topics inside a course that has lessons.

- **Audit pass (26 December 2026)**: balanced answer positions in the expansion questions with a deterministic option shuffle, fixed two duplicated questions and five explanations that referred to option positions, removed an unverified year hint from the Wales PS1 mathematics topics, corrected the GCSE course count in the coverage doc, updated the Home completion message, and added a content test that every expansion entry replaces a real mapped topic.

## Current work

- Content depth: a second lesson for topics that have one lesson.
- Human subject review of the new expansion lessons.
- Route-level code splitting to reduce the size of the single JavaScript bundle.

## Remaining work

- **Content depth and lessons per topic**: every mapped topic now has at least one published lesson, but the 360 topics added in December 2026 have one compact lesson each, and many earlier topics also have one lesson. A second lesson per topic, with more worked examples and practice, is the next content pass.
- **Human subject review**: new lessons are checked by automated content tests and self-review, but no human subject specialist has signed them off. Priority: language accuracy in French and Spanish lessons, science calculations, and sensitive history and citizenship topics. The Studio workflow supports moving content to "Awaiting review" and "Verified".
- **Hands-on assistive-technology testing**: screen-reader testing with NVDA, JAWS and VoiceOver on real devices has not been done. Only automated structure checks and keyboard-focused review were possible.
- **End-to-end automated browser tests**: not set up. Browser checking was done manually.
- **Exam-board specific mapping**: courses exist for the main boards, but lessons are currently shared across boards. Board-specific lessons and specification-change tracking remain to be built out.
- **Video files**: "animated explainers" are interactive widget scenes with captions, transcripts and narration, not recorded video files.

## Known issues and limitations

- Content Studio protection is local only. On static hosting there is no server-side authentication, so it is a workflow guard for learners, not a security boundary.
- Speech voices depend on the device and browser. Some browsers need a user action before voices are available, and voice quality varies.
- Optional online AI replies can be wrong. They are labelled "AI-generated · not verified by Atlas" and the offline tutor is always the fallback.
- The production bundle is one large JavaScript file (about 4.7 MB, roughly 1.3 MB compressed), so the first load and route changes can take longer on slower machines. Route-level code splitting is the next performance step.
- Curriculum mapping is based on public government programmes of study and awarding-organisation specification overviews. Always check the current specification for exams.

## Test results (26 December 2026)

- `npx tsc --noEmit`: 0 errors.
- `npm test`: 9 test files, 103 tests, all passing (content integrity, marking and lesson scoring, spaced repetition, XP, progress, speech formatting, export/import, AI tutor, speech engine).
- `npm run build`: succeeds (single JavaScript bundle about 4.7 MB, roughly 1.3 MB compressed). See [TESTING.md](TESTING.md) for details.

## Curriculum coverage summary

| Nation | Courses | With lessons | Mapped only | Learnable topics | Total topics |
| --- | ---: | ---: | ---: | ---: | ---: |
| England | 79 | 79 | 0 | 267 | 267 |
| Wales | 41 | 41 | 0 | 85 | 85 |
| Scotland | 51 | 51 | 0 | 102 | 102 |
| Northern Ireland | 37 | 37 | 0 | 74 | 74 |
| **Total** | **208** | **208** | **0** | **528** | **528** |

The in-app coverage tracker (About page and Content Studio) calculates these figures directly from the content files.

## Dependencies

- React 19.3, React DOM 19.3, React Router DOM 7.18
- Fontsource: Fredoka, Nunito, Atkinson Hyperlegible
- Development: Vite 8.4, TypeScript 7.1, Vitest 5.1, @vitejs/plugin-react 6.4, @types packages

No runtime third-party services, analytics or trackers.

## Deployment status

- Repository: GitHub `Flareon0703/project-atlas` (public).
- Hosting: GitHub Pages, deployed by GitHub Actions workflow `.github/workflows/deploy.yml`.
- URL: https://flareon0703.github.io/project-atlas/
- Check the repository's Actions tab and Pages settings page for the latest deployment.
