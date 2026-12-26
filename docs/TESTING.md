# Testing report

Last run: 26 December 2026.

## Automated checks

| Command | Result |
| --- | --- |
| `npx tsc --noEmit` | Pass, 0 errors |
| `npm test` (Vitest 5) | Pass, 9 test files, 103 tests, all pass |
| `npm run build` | Pass, production build written to `dist/` (single JavaScript bundle about 4.7 MB, roughly 1.33 MB compressed) |

The test suite covers:
- `src/content/content.test.ts` course and content integrity: unique course, lesson and question ids across all 208 courses; valid tutors, subjects, stages, statuses and specifications; published lessons are complete; questions are internally consistent; checkpoints only exist on topics with lessons; every expansion entry replaces a real mapped topic with a learnable lesson; coverage is counted honestly for all four nations (learnable topics plus mapped-only topics equals all 528 topics, and no course with lessons has a mapped-only topic).
- `src/assessment/mark.test.ts` marking for every question type, partial credit, written-answer guidance, and lesson scoring (`lessonScoreRatio`: skipped questions never earn credit; a lesson with no questions counts as explored).
- `src/revision/srs.test.ts` spaced-repetition scheduling.
- `src/gamification/xp.test.ts` XP, levels and streaks.
- `src/curriculum/progress.test.ts` lesson and topic unlocking rules.
- `src/lib/speechFormat.test.ts` sentence splitting and speech text cleaning.
- `src/storage/transfer.test.ts` export format and import validation.
- `src/ai/ai.test.ts` offline tutor answers, prompt building and safety limits.
- `src/speech/engine.test.ts` speech queue, cancel and voice selection with a mocked speech engine.

## Content expansion checks (26 December 2026)

The 360 topics added in `src/content/expansions/` were checked before the full test run:
- A structural script over the built catalogue confirmed 208 courses, 208 with lessons, 528 learnable topics, 0 mapped-only topics, 567 lessons, 7,156 questions and 0 duplicate question ids.
- Per-file checks of the expansion modules confirmed that topic ids, titles, strands, kinds and objectives match the mapped catalogue records; each new topic has four pages (teach, example, practice, quiz), a valid checkpoint and booster, valid answer indexes and permutations, and lowercase fill answers.
- `npx tsc --noEmit` reports 0 errors, including unused-import errors in the expansion files.
- Expansion MCQ and multi-select options are shuffled deterministically by question id when the catalogue loads, so correct answers are spread across all four option positions. Measured after the shuffle: 374 / 421 / 346 / 338 correct answers at positions 1–4 across 1,479 MCQs, with every answer index still valid.

## Browser checks (local preview, Chromium)

Checked on the local dev server on 25 December 2026:
- Onboarding: welcome → discover → nation → year → subjects → goals → tutors → start learning.
- Home dashboard, subject path page for KS2 Mathematics, and lesson page for "Understanding fractions".
- Tutor panel ("Ask Felix"): opened, asked "What is a fraction?" and received an offline answer built from the lesson.
- Lesson layout: the floating tutor button no longer overlaps the Next button.
- Revision Centre, Achievements, Explore, Study Tools, About, Content Studio setup gate, Quick quiz entry and the 404 page.
- Profile page after the final fixes; no console errors on a fresh load.
- Console: no errors on a fresh load and after navigating the main pages. One earlier warning ("Cannot update a component while rendering") was traced to the speech voice lookup in Profile and fixed by making the lookup quiet and adding an explicit refresh method.

After the independent audit, these fixes were checked in the browser preview:
- Lesson completion: the Finish button stays disabled with a clear message until every question is answered; a "Go to page N" button appears when the skipped question is on an earlier page; Next lesson appears on the completion screen when the next lesson is in the same topic.
- Mobile lesson layout at 390 × 780: the floating tutor button sits above the two-row lesson navigation with a clear gap.
- Lesson player routing: moving to another lesson (for example through "Next lesson") always opens the new lesson at its own page, with no completion screen or answers carried over from the previous lesson.
- Tutor panel: opening it moves focus to the question box; Escape closes it and focus returns to the Ask button.
- Profile and About: tutor count reads 22; review-status wording is shown on About.

## Live check after the content expansion

- The `Deploy to GitHub Pages` workflow ran for the content expansion commit and finished successfully.
- The live site returned HTTP 200 and served the same JavaScript bundle file name as the new local build.
- No browser click-through was done on the new expansion lessons; they were verified by the automated tests and the structural checks above.

## Not checked

- Screen readers (NVDA, JAWS, VoiceOver, TalkBack) and real mobile devices.
- Automated end-to-end browser tests (Playwright or similar) are not configured.
- Load and performance testing; the 4.7 MB single bundle has not been benchmarked on slow devices or slower connections.
- True/false balance in expansion questions: about 77% of the new true/false statements are true, so a learner who always picks True would score above chance on those items.
- Server-side security testing (no server exists).
