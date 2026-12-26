# Curriculum coverage

Atlas tracks coverage honestly against mapped curriculum records. It never claims full coverage when topics are only mapped.

## Nations and stages

| Nation | Framework | Stages |
| --- | --- | --- |
| England | National Curriculum and GCSE/A-Level subject content | KS1, KS2, KS3, KS4, post-16 |
| Wales | Curriculum for Wales (Progression Steps 1–5) and WJEC qualifications | Progression Steps 1–5, post-16 |
| Scotland | Curriculum for Excellence (First–Fourth Level) and SQA qualifications | First, Second, Third, Fourth Level, National 4/5, Higher, Advanced Higher |
| Northern Ireland | Northern Ireland Curriculum and CCEA qualifications | Foundation/KS1, KS2, KS3, KS4, post-16 |

Primary sources are public government curriculum documents and awarding-organisation specification overviews. Sources are stored on courses and listed in `src/data/specs.ts`. Where an awarding organisation's detailed specification has not been read in full, the corresponding specification is not claimed as verified.

## Verification statuses

Every course, topic and lesson carries one of eight statuses:

`not-researched` → `researching` → `mapped` → `in-development` → `awaiting-review` → `verified` → `published` (plus `needs-updating` for content that must be revisited).

Only lessons with status `verified` or `published` and at least one page are learnable. A course with no published lessons never shows a published status. A topic without learnable lessons appears as "in development" and cannot be opened, so learners are never shown empty lessons.

## Coverage on 26 December 2026

| Nation | Courses | With lessons | Mapped only | Learnable topics | Total topics | Lessons | Questions |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| England | 79 | 79 | 0 | 267 | 267 | 302 | 3,862 |
| Wales | 41 | 41 | 0 | 85 | 85 | 86 | 1,084 |
| Scotland | 51 | 51 | 0 | 102 | 102 | 104 | 1,280 |
| Northern Ireland | 37 | 37 | 0 | 74 | 74 | 75 | 930 |
| **Total** | **208** | **208** | **0** | **528** | **528** | **567** | **7,156** |

Every mapped course and every mapped topic now has at least one published lesson. No mapped-only topics remain in the catalogue. A course that has lessons still gives every one of its topics learnable lessons; the content tests fail if a mapped-only topic appears inside a course with lessons.

### What changed in December 2026

- **37 courses** already had complete lessons. They are unchanged: England KS1 Mathematics and English; KS2 Mathematics, English and Science; KS3 Mathematics, Science and English; 19 GCSE courses; Wales Mathematics Progression Steps 2–5; Scotland Mathematics First Level, Second Level and National 5; Northern Ireland Mathematics KS1, KS2 and KS3.
- **171 courses** that were curriculum-mapped only now have lessons for all **360** of their topics. These are England KS1–KS4 foundation subjects and all A-Level courses; Wales Progression Steps 1–5 and post-16 subjects; Scotland Third/Fourth Level, National 4/5, Higher and Advanced Higher; Northern Ireland KS1–KS4 and post-16 subjects.
- The new topics live in `src/content/expansions/exp-*.ts` (33 files). `applyExpansions()` in `src/content/expansions/index.ts` replaces the mapped-only skeleton topic with its expanded version and marks the course as published when it has published lessons.

### Depth of coverage

- Each newly expanded topic has **one** lesson with four pages (teach, example, practice, quiz), two flashcards, two or three vocabulary terms, a four-question checkpoint and a two-question booster: 12 questions per topic.
- Multiple-choice and multi-select options in the expansion topics are shuffled deterministically by question id when the catalogue loads, so correct answers are spread evenly across the four option positions.
- Topics that already had lessons keep their original lessons and depth.
- All new lessons have status "Published". They passed automated integrity checks and self-review, but they have **not** had human subject-specialist review. That review is the next step before any lesson moves to "Verified".
- A second lesson for topics that have only one lesson is the next depth pass.

## How new lessons are added

1. Pick a mapped topic in a skeleton file (`src/content/skeletons-*.ts`) or add a new course module. To give a mapped-only topic a full lesson, add a `{ courseId, topic }` entry in the matching `src/content/expansions/exp-*.ts` file; `applyExpansions()` swaps it in for the skeleton topic when the catalogue loads.
2. Build a complete topic: keep the topic id, strand and objectives; add a real description, `status: 'published'`, `lastReviewed`, at least one lesson with at least two pages (teach, example, practice, quiz), a checkpoint and a booster.
3. Every lesson and question needs a globally unique id. Content tests fail on duplicates or incomplete lessons.
4. Use the builders in `src/content/builders.ts` and follow the style of existing files (British English, original texts and examples, accurate explanations, worked examples, explanations for every answer).
5. Run `npm test` and `npx tsc --noEmit`.

The Content Studio lets an editor inspect coverage, change the review status of topics and lessons, and export a content pack for review. Edits in the Studio are local overrides stored in the browser.

## Content quality and review status

- All bundled questions are original Atlas questions (`origin: 'atlas'`). No exam-board papers or copyrighted textbook extracts are reproduced.
- Reading passages and historical sources are original sample texts written for Atlas and labelled as such.
- Lessons were written for this project with AI assistance and checked with automated integrity tests. They have **not** yet had line-by-line sign-off from a human subject specialist. The `lastReviewed` date records when the content was produced and checked, not an external endorsement.
- The 360 topics added in the December 2026 expansion are compact single lessons. A subject specialist should review them, especially language accuracy (French and Spanish), science calculations and sensitive history and citizenship topics.
- The app never presents mapped content as a complete lesson. It does not generate on-the-fly "lessons" to fill gaps.
