import type { Course, Lesson, Topic } from '../content/types';
import { getSpec, getAllCourses, isLessonLearnable, isTopicLearnable } from './catalog';
import type { NationId, VerificationStatus } from './types';
import { NATIONS } from '../data/nations';

export interface TopicCoverage {
  objectives: number;
  mappedSpecs: number;
  lessons: number;
  learnableLessons: number;
  questions: number;
  status: VerificationStatus;
}

export interface CourseCoverage {
  course: Course;
  topics: number;
  learnableTopics: number;
  mappedTopics: number;
  objectives: number;
  lessons: number;
  learnableLessons: number;
  questions: number;
  specs: number;
  specsMapped: number;
  status: VerificationStatus;
  percentPublished: number;
}

export function countQuestions(topic: Topic): number {
  let n = 0;
  for (const l of topic.lessons) {
    for (const p of l.pages) n += p.questions?.length ?? 0;
  }
  n += topic.checkpoint?.questions.length ?? 0;
  n += topic.booster?.length ?? 0;
  return n;
}

export function courseCoverage(course: Course): CourseCoverage {
  const topics = course.topics;
  const learnableTopics = topics.filter(isTopicLearnable).length;
  const lessons = topics.flatMap((t) => t.lessons);
  const learnableLessons = lessons.filter(isLessonLearnable).length;
  const specIds = course.specs ?? [];
  return {
    course,
    topics: topics.length,
    learnableTopics,
    mappedTopics: topics.length - learnableTopics,
    objectives: topics.reduce((s, t) => s + t.objectives.length, 0),
    lessons: lessons.length,
    learnableLessons,
    questions: topics.reduce((s, t) => s + countQuestions(t), 0),
    specs: specIds.length,
    specsMapped: specIds.filter((id) => Boolean(getSpec(id))).length,
    status: course.status,
    percentPublished: lessons.length > 0 ? learnableLessons / lessons.length : 0,
  };
}

export interface NationCoverage {
  nation: NationId;
  name: string;
  courses: number;
  publishedCourses: number;
  mappedCourses: number;
  learnableTopics: number;
  mappedTopics: number;
  objectives: number;
  learnableLessons: number;
  questions: number;
  specs: number;
  bySubject: { subjectId: string; courses: number; learnableLessons: number; mappedTopics: number }[];
}

export function nationCoverage(nation: NationId, courses: Course[] = getAllCourses()): NationCoverage {
  const list = courses.filter((c) => c.nation === nation);
  const rows = list.map(courseCoverage);
  const bySubjectMap = new Map<string, { subjectId: string; courses: number; learnableLessons: number; mappedTopics: number }>();
  for (const r of rows) {
    const cur = bySubjectMap.get(r.course.subjectId) ?? { subjectId: r.course.subjectId, courses: 0, learnableLessons: 0, mappedTopics: 0 };
    cur.courses += 1;
    cur.learnableLessons += r.learnableLessons;
    cur.mappedTopics += r.mappedTopics;
    bySubjectMap.set(r.course.subjectId, cur);
  }
  const def = NATIONS.find((n) => n.id === nation);
  return {
    nation,
    name: def?.name ?? nation,
    courses: rows.length,
    publishedCourses: rows.filter((r) => r.learnableLessons > 0).length,
    mappedCourses: rows.filter((r) => r.learnableLessons === 0).length,
    learnableTopics: rows.reduce((s, r) => s + r.learnableTopics, 0),
    mappedTopics: rows.reduce((s, r) => s + r.mappedTopics, 0),
    objectives: rows.reduce((s, r) => s + r.objectives, 0),
    learnableLessons: rows.reduce((s, r) => s + r.learnableLessons, 0),
    questions: rows.reduce((s, r) => s + r.questions, 0),
    specs: rows.reduce((s, r) => s + r.specs, 0),
    bySubject: [...bySubjectMap.values()].sort((a, b) => b.learnableLessons - a.learnableLessons),
  };
}

export function overallCoverage(courses: Course[] = getAllCourses()): NationCoverage[] {
  return NATIONS.map((n) => nationCoverage(n.id, courses));
}

export function coverageWord(percent: number): string {
  if (percent >= 0.99) return 'Complete';
  if (percent >= 0.66) return 'Mostly ready';
  if (percent >= 0.33) return 'Taking shape';
  if (percent > 0) return 'Started';
  return 'Mapping';
}

export function lessonFlashcardCount(lesson: Lesson): number {
  return lesson.flashcards?.length ?? 0;
}
