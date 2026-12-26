import { describe, it, expect } from 'vitest';
import { COURSES, CONTENT_VERSION } from './index';
import type { Question } from './types';
import { SPEC_MAP } from '../data/specs';
import { TUTOR_MAP } from '../data/tutors';
import { SUBJECT_MAP } from '../data/subjects';
import { NATIONS } from '../data/nations';
import { LEARNABLE_STATUSES, STATUS_ORDER, type VerificationStatus } from '../curriculum/types';
import { getPathTopics } from '../curriculum/catalog';
import { courseCoverage, overallCoverage } from '../curriculum/coverage';
import { EXPANSIONS } from './expansions';

const stageIds = new Set(NATIONS.flatMap((n) => n.stages.map((s) => `${n.id}:${s.id}`)));

describe('curriculum catalogue integrity', () => {
  it('has a content version and a non-empty, uniquely identified course list', () => {
    expect(CONTENT_VERSION.length).toBeGreaterThan(0);
    expect(COURSES.length).toBeGreaterThan(10);
    const ids = COURSES.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('every course uses known tutors, subjects, stages, statuses and specifications', () => {
    for (const c of COURSES) {
      expect(TUTOR_MAP[c.tutorId], `tutor ${c.tutorId} for ${c.id}`).toBeTruthy();
      expect(SUBJECT_MAP[c.subjectId], `subject ${c.subjectId} for ${c.id}`).toBeTruthy();
      expect(stageIds.has(`${c.nation}:${c.stageId}`), `stage ${c.nation}:${c.stageId} for ${c.id}`).toBe(true);
      expect(STATUS_ORDER).toContain(c.status);
      for (const specId of c.specs ?? []) {
        expect(SPEC_MAP[specId], `spec ${specId} for ${c.id}`).toBeTruthy();
      }
      expect(c.topics.length, `topics for ${c.id}`).toBeGreaterThan(0);
    }
  });

  it('every specification is well formed and uses a known board', () => {
    const boards = new Set(['aqa', 'edexcel', 'ocr', 'wjec', 'eduqas', 'ccea', 'sqa', 'cambridge']);
    for (const s of Object.values(SPEC_MAP)) {
      expect(s.id.length).toBeGreaterThan(0);
      expect(s.code.length).toBeGreaterThan(0);
      expect(boards.has(s.board), `board ${s.board} for ${s.id}`).toBe(true);
      expect(STATUS_ORDER).toContain(s.status);
      expect(s.qualification.length).toBeGreaterThan(0);
    }
  });

  it('uses only valid verification statuses and no learnable content in skeletons', () => {
    for (const c of COURSES) {
      const learnable = LEARNABLE_STATUSES as VerificationStatus[];
      const hasLessons = c.topics.some((t) => t.lessons.length > 0);
      if (!hasLessons) {
        expect(learnable.includes(c.status), `skeleton ${c.id} must not claim a learnable status`).toBe(false);
      }
      for (const t of c.topics) {
        expect(STATUS_ORDER).toContain(t.status);
        for (const ref of Object.keys(t.specRefs ?? {})) {
          expect(SPEC_MAP[ref], `specRef ${ref} in ${c.id}/${t.id}`).toBeTruthy();
        }
        for (const l of t.lessons) {
          expect(STATUS_ORDER).toContain(l.status);
        }
      }
    }
  });

  it('lesson ids and question ids are globally unique', () => {
    const lessonIds = new Set<string>();
    const questionIds = new Map<string, string>();
    const dupLessons: string[] = [];
    const dupQuestions: string[] = [];
    const checkQ = (q: Question, where: string) => {
      if (questionIds.has(q.id)) dupQuestions.push(`${q.id}: ${questionIds.get(q.id)} AND ${where}`);
      else questionIds.set(q.id, where);
    };
    for (const c of COURSES) {
      for (const t of c.topics) {
        for (const l of t.lessons) {
          if (lessonIds.has(l.id)) dupLessons.push(`${l.id}: ${c.id}/${t.id}`);
          lessonIds.add(l.id);
          for (const p of l.pages) for (const q of p.questions ?? []) checkQ(q, `${c.id}/${t.id}/${l.id}/${p.id}`);
        }
        for (const q of t.checkpoint?.questions ?? []) checkQ(q, `${c.id}/${t.id}/checkpoint`);
        for (const q of t.booster ?? []) checkQ(q, `${c.id}/${t.id}/booster`);
      }
    }
    expect(dupLessons, `duplicate lesson ids: ${dupLessons.join(' | ')}`).toEqual([]);
    expect(dupQuestions, `duplicate question ids: ${dupQuestions.join(' | ')}`).toEqual([]);
    expect(lessonIds.size).toBeGreaterThan(20);
    expect(questionIds.size).toBeGreaterThan(100);
  });

  it('every published lesson is genuinely complete', () => {
    for (const c of COURSES) {
      for (const t of c.topics) {
        for (const l of t.lessons) {
          if (!LEARNABLE_STATUSES.includes(l.status)) continue;
          const where = `${c.id}/${t.id}/${l.id}`;
          expect(l.title.length, where).toBeGreaterThan(2);
          expect(l.objective.length, where).toBeGreaterThan(8);
          expect(l.minutes, where).toBeGreaterThan(0);
          expect(l.pages.length, where).toBeGreaterThanOrEqual(2);
          for (const p of l.pages) {
            expect(p.title.length, `${where}:${p.id}`).toBeGreaterThan(0);
            const hasContent = (p.blocks?.length ?? 0) + (p.questions?.length ?? 0) + (p.tutorLine ? 1 : 0);
            expect(hasContent, `${where}:${p.id} has no content`).toBeGreaterThan(0);
          }
          for (const card of l.flashcards ?? []) {
            expect(card.front.length, where).toBeGreaterThan(0);
            expect(card.back.length, where).toBeGreaterThan(0);
          }
          if (l.explainer) {
            expect(l.explainer.scenes.length, `${where} explainer`).toBeGreaterThan(0);
            for (const s of l.explainer.scenes) expect(s.caption.length, `${where} scene caption`).toBeGreaterThan(0);
          }
        }
      }
    }
  });

  it('every question is internally consistent', () => {
    const inspect = (q: Question, where: string) => {
      expect(q.prompt.length, where).toBeGreaterThan(3);
      expect(q.explanation.length, where).toBeGreaterThan(3);
      if (q.type === 'mcq') {
        expect(q.options.length, where).toBeGreaterThanOrEqual(2);
        expect(q.answer, where).toBeGreaterThanOrEqual(0);
        expect(q.answer, where).toBeLessThan(q.options.length);
      } else if (q.type === 'multi') {
        expect(q.answers.length, where).toBeGreaterThan(0);
        for (const a of q.answers) expect(a, where).toBeLessThan(q.options.length);
      } else if (q.type === 'match') {
        expect(q.pairs.length, where).toBe(q.left.length);
        for (const p of q.pairs) expect(p, where).toBeLessThan(q.right.length);
      } else if (q.type === 'order') {
        expect(q.correctOrder.length, where).toBe(q.items.length);
        expect([...q.correctOrder].sort((a, b) => a - b), where).toEqual(q.items.map((_, i) => i));
      } else if (q.type === 'fill') {
        expect(q.blanks.length, where).toBeGreaterThan(0);
        for (const b of q.blanks) expect(b.answers.length, where).toBeGreaterThan(0);
      } else if (q.type === 'numeric') {
        expect(Number.isFinite(q.answer), where).toBe(true);
      } else if (q.type === 'written') {
        expect(q.marks, where).toBeGreaterThan(0);
        expect(q.markScheme.length, where).toBeGreaterThan(0);
        expect(q.modelAnswer.length, where).toBeGreaterThan(10);
      } else if (q.type === 'extended') {
        expect(q.marks, where).toBeGreaterThan(0);
        expect(q.bands.length, where).toBeGreaterThan(0);
        for (const b of q.bands) expect(b.marks, where).toBeLessThanOrEqual(q.marks);
        expect(q.modelAnswer.length, where).toBeGreaterThan(10);
        expect(q.guidance.length, where).toBeGreaterThan(5);
      }
    };
    for (const c of COURSES) {
      for (const t of c.topics) {
        for (const l of t.lessons) for (const p of l.pages) for (const q of p.questions ?? []) inspect(q, `${c.id}/${t.id}/${l.id}/${q.id}`);
        for (const q of t.checkpoint?.questions ?? []) inspect(q, `${c.id}/${t.id}/checkpoint/${q.id}`);
        for (const q of t.booster ?? []) inspect(q, `${c.id}/${t.id}/booster/${q.id}`);
      }
    }
  });

  it('checkpoints are valid and only exist on topics with lessons', () => {
    for (const c of COURSES) {
      for (const t of c.topics) {
        if (!t.checkpoint) continue;
        expect(t.lessons.length, `${c.id}/${t.id} has a checkpoint without lessons`).toBeGreaterThan(0);
        expect(t.checkpoint.questions.length, `${c.id}/${t.id} checkpoint questions`).toBeGreaterThan(0);
        expect(t.checkpoint.passMark, `${c.id}/${t.id} passMark`).toBeGreaterThan(0);
        expect(t.checkpoint.passMark, `${c.id}/${t.id} passMark`).toBeLessThanOrEqual(100);
      }
    }
  });

  it('every expansion entry replaces a mapped topic in the catalogue', () => {
    const coursesById = new Map(COURSES.map((c) => [c.id, c]));
    const seen = new Set<string>();
    for (const e of EXPANSIONS) {
      const key = `${e.courseId}/${e.topic.id}`;
      expect(seen.has(key), `duplicate expansion entry ${key}`).toBe(false);
      seen.add(key);
      const course = coursesById.get(e.courseId);
      expect(course, `expansion course ${e.courseId}`).toBeTruthy();
      const topic = course?.topics.find((t) => t.id === e.topic.id);
      expect(topic, `expansion topic ${key}`).toBeTruthy();
      expect(topic?.description, `expansion not applied ${key}`).toBe(e.topic.description);
      expect(topic?.lessons.some((l) => LEARNABLE_STATUSES.includes(l.status)), `expansion has no learnable lesson ${key}`).toBe(true);
    }
  });

  it('coverage tracks ready content honestly across all four nations', () => {
    const cov = overallCoverage(COURSES);
    expect(cov.map((n) => n.nation).sort()).toEqual(['england', 'ni', 'scotland', 'wales']);
    const totalCourses = cov.reduce((s, n) => s + n.courses, 0);
    expect(totalCourses).toBe(COURSES.length);
    for (const n of cov) {
      expect(n.learnableLessons, n.name).toBeGreaterThanOrEqual(0);
      expect(n.learnableTopics, n.name).toBeGreaterThan(0);
      expect(n.mappedTopics, n.name).toBeGreaterThanOrEqual(0);
      expect(n.publishedCourses + n.mappedCourses, n.name).toBe(n.courses);
    }
    // Ready content exists for learners, and every topic is counted as either learnable or mapped only.
    const readyLessons = cov.reduce((s, n) => s + n.learnableLessons, 0);
    const mappedOnlyTopics = cov.reduce((s, n) => s + n.mappedTopics, 0);
    const learnableTopics = cov.reduce((s, n) => s + n.learnableTopics, 0);
    const totalTopics = COURSES.reduce((s, c) => s + c.topics.length, 0);
    expect(readyLessons).toBeGreaterThan(20);
    expect(learnableTopics + mappedOnlyTopics).toBe(totalTopics);
    expect(getPathTopics(COURSES.find((c) => c.topics.some((t) => t.lessons.length > 0)) as (typeof COURSES)[number]).length).toBeGreaterThan(0);
    // A course that has lessons must give every one of its topics learnable lessons.
    for (const c of COURSES) {
      const cov = courseCoverage(c);
      if (cov.learnableLessons > 0) {
        expect(cov.mappedTopics, `${c.id} has mapped-only topics inside a course with lessons`).toBe(0);
      }
    }
  });
});
