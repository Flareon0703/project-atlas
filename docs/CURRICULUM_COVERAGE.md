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

## Coverage on 25 December 2026

| Nation | Courses | With lessons | Mapped only | Learnable topics | Total topics | Lessons | Questions |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| England | 79 | 27 | 52 | 121 | 267 | 156 | 2,110 |
| Wales | 41 | 4 | 37 | 19 | 85 | 20 | 292 |
| Scotland | 51 | 3 | 48 | 14 | 102 | 16 | 224 |
| Northern Ireland | 37 | 3 | 34 | 14 | 74 | 15 | 210 |
| **Total** | **208** | **37** | **171** | **168** | **528** | **207** | **2,836** |

Every one of the 37 courses that has lessons now has lessons for **all** of its topics. There are no published courses with mapped-only topics left inside them.

### Courses with complete lessons

**England (27)**
- KS1 Mathematics, KS1 English
- KS2 Mathematics, KS2 English, KS2 Science
- KS3 Mathematics, KS3 Science, KS3 English
- GCSE Mathematics, GCSE Combined Science, GCSE Biology, GCSE Chemistry, GCSE Physics, GCSE Computing, GCSE English Language, GCSE English Literature, GCSE History, GCSE Geography, GCSE Spanish, GCSE French, GCSE Business, GCSE Economics, GCSE Psychology, GCSE Sociology, GCSE Physical Education, GCSE Citizenship Studies, GCSE Religious Studies

**Wales (4)**
- Mathematics Progression Steps 2, 3, 4 and 5

**Scotland (3)**
- Mathematics First Level, Second Level, National 5

**Northern Ireland (3)**
- Mathematics KS1, KS2, KS3

### Mapped only (no lessons yet)

171 courses remain mapped only, covering a further 360 topics. They include:
- England: KS1 foundation subjects, KS2 humanities/arts/languages/computing, KS3 history/geography/computing/languages/arts/citizenship/RE, GCSE options, and all A-Level courses.
- Wales: Progression Steps 1–5 for English, science, humanities, arts, languages, and post-16.
- Scotland: Third/Fourth Level, National 4, Higher and Advanced Higher mathematics, plus BGE and senior-phase courses in other subjects.
- Northern Ireland: KS4 and post-16 mathematics, plus primary, KS3 and KS4 courses in other subjects.

These are clearly labelled "In development" in the app. The About page and Content Studio show live figures from `src/curriculum/coverage.ts`.

## How new lessons are added

1. Pick a mapped topic in a skeleton file (`src/content/skeletons-*.ts`) or add a new course module.
2. Build a complete topic: keep the topic id, strand and objectives; add a real description, `status: 'published'`, `lastReviewed`, at least one lesson with at least two pages (teach, example, practice, quiz), a checkpoint and a booster.
3. Every lesson and question needs a globally unique id. Content tests fail on duplicates or incomplete lessons.
4. Use the builders in `src/content/builders.ts` and follow the style of existing files (British English, original texts and examples, accurate explanations, worked examples, explanations for every answer).
5. Run `npm test` and `npx tsc --noEmit`.

The Content Studio lets an editor inspect coverage, change the review status of topics and lessons, and export a content pack for review. Edits in the Studio are local overrides stored in the browser.

## Content quality and review status

- All bundled questions are original Atlas questions (`origin: 'atlas'`). No exam-board papers or copyrighted textbook extracts are reproduced.
- Reading passages and historical sources are original sample texts written for Atlas and labelled as such.
- Lessons were written for this project with AI assistance and checked with automated integrity tests. They have **not** yet had line-by-line sign-off from a human subject specialist. The `lastReviewed` date records when the content was produced and checked, not an external endorsement.
- Where a subject is not yet covered with lessons, the app says so. It does not generate on-the-fly "lessons" to fill gaps.
