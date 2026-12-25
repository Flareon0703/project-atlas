# Testing report

Last run: 25 December 2026.

## Automated checks

| Command | Result |
| --- | --- |
| `npx tsc --noEmit` | Pass, 0 errors |
| `npm test` (Vitest 5) | Pass, 9 test files, 102 tests, all pass |
| `npm run build` | Pass, production build written to `dist/` |

The test suite covers:
- `src/content/content.test.ts` course and content integrity: unique course, lesson and question ids across all 208 courses; valid tutors, subjects, stages, statuses and specifications; published lessons are complete; questions are internally consistent; checkpoints only exist on topics with lessons; coverage is counted honestly for all four nations.
- `src/assessment/mark.test.ts` marking for every question type, partial credit, written-answer guidance, and lesson scoring (`lessonScoreRatio`: skipped questions never earn credit; a lesson with no questions counts as explored).
- `src/revision/srs.test.ts` spaced-repetition scheduling.
- `src/gamification/xp.test.ts` XP, levels and streaks.
- `src/curriculum/progress.test.ts` lesson and topic unlocking rules.
- `src/lib/speechFormat.test.ts` sentence splitting and speech text cleaning.
- `src/storage/transfer.test.ts` export format and import validation.
- `src/ai/ai.test.ts` offline tutor answers, prompt building and safety limits.
- `src/speech/engine.test.ts` speech queue, cancel and voice selection with a mocked speech engine.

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

## Not checked

- Screen readers (NVDA, JAWS, VoiceOver, TalkBack) and real mobile devices.
- Automated end-to-end browser tests (Playwright or similar) are not configured.
- Load and performance testing; dev-mode route changes were slow during the check, and the production build was not benchmarked.
- Live GitHub Pages site was opened after the final deployment: onboarding was completed on the live site, the About page showed the catalogue figures, and a deep-linked lesson loaded. The post-audit changes were rechecked in the local preview; the live check after redeploy is recorded in `PROJECT_PROGRESS.md`.
- Server-side security testing (no server exists).
