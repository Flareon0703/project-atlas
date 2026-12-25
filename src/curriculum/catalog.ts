import { COURSES } from '../content/index';
import type { Course, Lesson, Topic } from '../content/types';
import { LEARNABLE_STATUSES, type QualificationId, type SpecDef, type SubjectDef, type TutorDef, type VerificationStatus } from './types';
import { SPECS, SPEC_MAP } from '../data/specs';
import { getTutor } from '../data/tutors';
import { getSubject } from '../data/subjects';

export type OverrideMap = Record<string, { status?: VerificationStatus; lastReviewed?: string; title?: string; objective?: string }>;

let overrides: OverrideMap = {};
let overrideVersion = 0;
const effectiveCache = new Map<string, Course>();

/** Called by the store when editorial overrides change (Content Studio). */
export function setContentOverrides(next: OverrideMap): void {
  overrides = next || {};
  overrideVersion += 1;
  effectiveCache.clear();
}

export function getOverrideVersion(): number {
  return overrideVersion;
}

function applyOverrides(course: Course): Course {
  if (Object.keys(overrides).length === 0) return course;
  const cached = effectiveCache.get(course.id);
  if (cached) return cached;
  const topics = course.topics.map((t) => {
    const tOverride = overrides[`topic:${course.id}:${t.id}`];
    const lessons = t.lessons.map((l) => {
      const lOverride = overrides[`lesson:${course.id}:${t.id}:${l.id}`];
      if (!lOverride) return l;
      return {
        ...l,
        status: lOverride.status ?? l.status,
        lastReviewed: lOverride.lastReviewed ?? l.lastReviewed,
        title: lOverride.title ?? l.title,
        objective: lOverride.objective ?? l.objective,
      };
    });
    if (!tOverride) return { ...t, lessons };
    return { ...t, status: tOverride.status ?? t.status, lastReviewed: tOverride.lastReviewed ?? t.lastReviewed, lessons };
  });
  const effective: Course = { ...course, topics };
  effectiveCache.set(course.id, effective);
  return effective;
}

const BASE_COURSE_MAP: Record<string, Course> = Object.fromEntries(COURSES.map((c) => [c.id, c]));

export function getAllCourses(): Course[] {
  return COURSES.map(applyOverrides);
}

export function getCourse(courseId: string | undefined): Course | undefined {
  if (!courseId) return undefined;
  const base = BASE_COURSE_MAP[courseId];
  return base ? applyOverrides(base) : undefined;
}

export function getCoursesForStage(nation: string, stageId: string): Course[] {
  return getAllCourses().filter((c) => c.nation === nation && c.stageId === stageId);
}

export function getCoursesForSelection(nation: string, stageId: string, qualification?: QualificationId): Course[] {
  return getCoursesForStage(nation, stageId).filter((c) => !c.qualification || !qualification || c.qualification === qualification);
}

export function getSpec(specId: string | undefined): SpecDef | undefined {
  return specId ? SPEC_MAP[specId] : undefined;
}

export function getSpecsForCourse(courseId: string): SpecDef[] {
  const course = getCourse(courseId);
  if (!course?.specs) return [];
  return course.specs.map((id) => SPEC_MAP[id]).filter((s): s is SpecDef => Boolean(s));
}

/** Non-qualification courses have a single implicit "curriculum" option (specId undefined). */
export function isQualificationCourse(course: Course): boolean {
  return Boolean(course.specs && course.specs.length > 0);
}

export function getTutorFor(course: Course | undefined, topic?: Topic, lesson?: Lesson): TutorDef {
  return getTutor(lesson?.tutorId ?? topic?.tutorId ?? course?.tutorId ?? 'tavi');
}

export function getSubjectFor(course: Course): SubjectDef {
  return getSubject(course.subjectId);
}

export function getAllSpecs(): SpecDef[] {
  return SPECS;
}

export function isLessonLearnable(lesson: Lesson): boolean {
  return LEARNABLE_STATUSES.includes(lesson.status) && lesson.pages.length > 0;
}

export function isTopicLearnable(topic: Topic): boolean {
  return topic.lessons.some(isLessonLearnable);
}

export interface ResolvedLesson {
  course: Course;
  topic: Topic;
  lesson: Lesson;
  topicIndex: number;
  lessonIndex: number;
}

export function findLesson(courseId: string, lessonId: string, topicId?: string): ResolvedLesson | undefined {
  const course = getCourse(courseId);
  if (!course) return undefined;
  for (let ti = 0; ti < course.topics.length; ti += 1) {
    const topic = course.topics[ti];
    if (topicId && topic.id !== topicId) continue;
    const li = topic.lessons.findIndex((l) => l.id === lessonId);
    if (li >= 0) return { course, topic, lesson: topic.lessons[li], topicIndex: ti, lessonIndex: li };
  }
  return undefined;
}

export function findTopic(courseId: string, topicId: string): { course: Course; topic: Topic; topicIndex: number } | undefined {
  const course = getCourse(courseId);
  if (!course) return undefined;
  const ti = course.topics.findIndex((t) => t.id === topicId);
  if (ti < 0) return undefined;
  return { course, topic: course.topics[ti], topicIndex: ti };
}

/** Topics that form the learning path for a given specification (published/learnable content only). */
export function getPathTopics(course: Course, specId?: string): Topic[] {
  return course.topics.filter((t) => {
    if (!isTopicLearnable(t)) return false;
    if (specId && course.specs && course.specs.length > 0) {
      const refs = t.specRefs;
      if (refs && Object.keys(refs).length > 0 && !refs[specId]) return false;
    }
    return true;
  });
}

/** Mapped topics whose lessons are not yet available (shown clearly as in development). */
export function getUpcomingTopics(course: Course): Topic[] {
  return course.topics.filter((t) => !isTopicLearnable(t));
}

export function getDefaultSpecId(course: Course, qualification?: QualificationId): string | undefined {
  if (!course.specs || course.specs.length === 0) return undefined;
  return course.specs.find((id) => {
    const s = SPEC_MAP[id];
    return s && (!qualification || s.qualification === qualification);
  }) ?? course.specs[0];
}

export interface GlossaryEntry {
  term: string;
  meaning: string;
  subjectId: string;
  courseId: string;
  courseTitle: string;
  topicId?: string;
  lessonId?: string;
  lessonTitle?: string;
}

/** Aggregates vocabulary from every published lesson into a searchable learning dictionary. */
export function getGlossary(): GlossaryEntry[] {
  const entries: GlossaryEntry[] = [];
  const seen = new Set<string>();
  for (const course of getAllCourses()) {
    for (const topic of course.topics) {
      for (const lesson of topic.lessons) {
        if (!isLessonLearnable(lesson)) continue;
        const terms = [...(lesson.vocabulary ?? []), ...(lesson.vocab ?? [])];
        for (const page of lesson.pages) {
          for (const block of page.blocks ?? []) {
            if (block.type === 'vocab') terms.push(...block.terms);
          }
        }
        for (const t of terms) {
          const key = `${course.subjectId}:${t.term.toLowerCase()}`;
          if (seen.has(key)) continue;
          seen.add(key);
          entries.push({ term: t.term, meaning: t.meaning, subjectId: course.subjectId, courseId: course.id, courseTitle: course.title, topicId: topic.id, lessonId: lesson.id, lessonTitle: lesson.title });
        }
      }
    }
  }
  return entries.sort((a, b) => a.term.localeCompare(b.term));
}
