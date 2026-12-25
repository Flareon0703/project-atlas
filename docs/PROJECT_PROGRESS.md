# Project progress

Last updated: 25 December 2026. Content version: `2026.12.25`.

## Completed work

- **Platform shell**: Vite 8 + React 19 + TypeScript, hash-based routing so deep links work on static hosting, responsive layout, original illustrations and tutor artwork.
- **Onboarding**: welcome, discover, nation, year/stage, subjects, goals, meet tutors, finish. No account needed. Returning learners go straight to the dashboard.
- **Curriculum catalogue**: 208 courses across England, Wales, Scotland and Northern Ireland, 528 topics with objectives, strands, year hints, specifications and sources. Specifications registered in `src/data/specs.ts`.
- **Learning engine**: subject paths, ordered lessons, checkpoints, boosters, retries, hints, explanations and auto-marked question types (multiple choice, multi-select, true/false, matching, ordering, fill-in-the-blank, numeric, written and extended answers). A lesson can only be completed after every question in it has been answered, and skipped questions never earn credit (`src/assessment/lessonScore.ts`).
- **Published content**: 37 courses with 207 complete lessons and 2,836 questions. All 37 courses have lessons for every topic. See [CURRICULUM_COVERAGE.md](CURRICULUM_COVERAGE.md).
- **Revision Centre**: spaced-repetition flashcards, due cards, mistakes practice, revision planner, revision sessions, quick quiz, revision quiz, practice, diagnostic and mock exams.
- **Tutors and speech**: 22 original animal tutors with 8 expressions, animations, per-tutor voice hints and overrides, three voice modes and sentence-by-sentence speech with captions. Speech is never required: every line is text.
- **Offline Atlas Tutor**: answers from the current lesson (explain, hint, practice, study plan, chat). Optional user-key AI providers (OpenAI-compatible and Google Gemini) with clear labels and automatic fallback.
- **Study tools**: learning dictionary, formula library, atom explorer, timeline explorer, writing workshop and notes.
- **Gamification**: XP, levels, streaks, badges, challenges and celebrations.
- **Local data**: IndexedDB storage with localStorage and memory fallback, autosave, export, import, reset, curriculum settings.
- **Content Studio**: local passphrase gate (SHA-256 hash stored locally), coverage tracker, review workflow with eight verification statuses, content-pack export and editor guide.
- **Documentation**: this folder plus README.
- **Deployment**: published on GitHub Pages at https://flareon0703.github.io/project-atlas/ by the `Deploy to GitHub Pages` workflow (the run for commit `38da466` succeeded on 25 December 2026). The live About page shows the same figures as the catalogue (208 courses, 37 with lessons, 207 lessons, 2,836 questions). Onboarding was completed end to end on the live site, and a lesson loaded with no console errors.
- **Audit pass (25 December 2026)**: fixed lesson completion integrity (Finish is blocked until all questions are answered; skipped questions never score), the lesson player now remounts for each lesson so the completion screen and answers never carry over to the next lesson, mobile tutor-button offset, tutor panel keyboard focus and Escape close, tutor count shown as 22 everywhere, honest review-status wording in About/Profile/Studio and docs, and added a content test that forbids mapped-only topics inside a course that has lessons.

## Current work

- Content expansion beyond the 37 complete courses (priority courses are listed under Remaining work).
- Applying the remaining nice-to-have audit suggestions (code splitting, removing superseded skeleton entries).

## Remaining work

- **Content coverage**: 171 mapped courses (360 topics) still have no lessons. They are labelled "in development" in the app. Priority next courses: Scotland Third/Fourth Level, National 4, Higher and Advanced Higher mathematics; Northern Ireland KS4 and post-16 mathematics; Wales Progression Step 1 mathematics; England KS2/KS3 foundation subjects; GCSE design and technology, art and design, music, drama and media studies; BGE and senior-phase courses in other subjects across Wales, Scotland and Northern Ireland; and all A-Level courses.
- **Lessons per topic**: many published topics currently have one lesson. A second lesson per topic is the next depth pass for topics that need more teaching and practice.
- **Human subject review**: new lessons are checked by automated content tests and self-review, but no human subject specialist has signed them off. The Studio workflow supports moving content to "Awaiting review" and "Verified".
- **Hands-on assistive-technology testing**: screen-reader testing with NVDA, JAWS and VoiceOver on real devices has not been done. Only automated structure checks and keyboard-focused review were possible.
- **End-to-end automated browser tests**: not set up. Browser checking was done manually.
- **Exam-board specific mapping**: courses exist for the main boards, but lessons are currently shared across boards. Board-specific lessons and specification-change tracking remain to be built out.
- **Video files**: "animated explainers" are interactive widget scenes with captions, transcripts and narration, not recorded video files.

## Known issues and limitations

- Content Studio protection is local only. On static hosting there is no server-side authentication, so it is a workflow guard for learners, not a security boundary.
- Speech voices depend on the device and browser. Some browsers need a user action before voices are available, and voice quality varies.
- Optional online AI replies can be wrong. They are labelled "AI-generated · not verified by Atlas" and the offline tutor is always the fallback.
- The production bundle is one large JavaScript file (about 2.3 MB, roughly 600 kB compressed), so the first load and route changes can take over a second on slower machines. Route-level code splitting is the next performance step.
- Curriculum mapping is based on public government programmes of study and awarding-organisation specification overviews. Always check the current specification for exams.

## Test results (25 December 2026)

- `npx tsc --noEmit`: 0 errors.
- `npm test`: 9 test files, 102 tests, all passing (content integrity, marking and lesson scoring, spaced repetition, XP, progress, speech formatting, export/import, AI tutor, speech engine).
- `npm run build`: succeeds. See [TESTING.md](TESTING.md) for details.

## Curriculum coverage summary

| Nation | Courses | With lessons | Mapped only | Learnable topics | Total topics |
| --- | ---: | ---: | ---: | ---: | ---: |
| England | 79 | 27 | 52 | 121 | 267 |
| Wales | 41 | 4 | 37 | 19 | 85 |
| Scotland | 51 | 3 | 48 | 14 | 102 |
| Northern Ireland | 37 | 3 | 34 | 14 | 74 |
| **Total** | **208** | **37** | **171** | **168** | **528** |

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
