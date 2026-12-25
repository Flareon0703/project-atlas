import type { Course } from '../content/types';
import type { FlashcardState, LearnerData } from '../state/types';
import { findTopic, getCourse, getPathTopics, getSubjectFor, isTopicLearnable } from '../curriculum/catalog';
import { dueCards } from './srs';

export interface WeakTopic {
  courseId: string;
  topicId: string;
  title: string;
  courseTitle: string;
  subjectId: string;
  accuracy: number;
  attempts: number;
}

export interface Recommendation {
  id: string;
  reason: 'due-cards' | 'weak-topic' | 'quick-quiz' | 'mock' | 'diagnostic' | 'start';
  title: string;
  detail: string;
  courseId?: string;
  topicId?: string;
  count?: number;
}

export interface RevisionPlan {
  dueCount: number;
  cards: FlashcardState[];
  weakTopics: WeakTopic[];
  studiedCourses: Course[];
  recommendations: Recommendation[];
  totalCards: number;
}

/** Active courses: the learner's selected courses that still have published lessons. */
export function getActiveCourses(data: LearnerData): Course[] {
  const ids = data.profile?.subjects.map((s) => s.courseId) ?? [];
  return ids
    .map((id) => getCourse(id))
    .filter((c): c is Course => Boolean(c && c.topics.some(isTopicLearnable)));
}

export function findWeakTopics(data: LearnerData, limit = 5): WeakTopic[] {
  const groups = new Map<string, { seen: number; correct: number }>();
  for (const s of Object.values(data.questionStats)) {
    const key = `${s.courseId}|${s.topicId}`;
    const cur = groups.get(key) ?? { seen: 0, correct: 0 };
    cur.seen += s.seen;
    cur.correct += s.correct;
    groups.set(key, cur);
  }
  const out: WeakTopic[] = [];
  for (const [key, g] of groups) {
    if (g.seen === 0) continue;
    const accuracy = g.correct / g.seen;
    if (accuracy >= 0.75 || (g.seen < 2 && accuracy >= 0.5)) continue;
    const [courseId, topicId] = key.split('|');
    const found = findTopic(courseId, topicId);
    if (!found) continue;
    out.push({
      courseId,
      topicId,
      title: found.topic.title,
      courseTitle: found.course.title,
      subjectId: found.course.subjectId,
      accuracy,
      attempts: g.seen,
    });
  }
  return out.sort((a, b) => a.accuracy - b.accuracy || b.attempts - a.attempts).slice(0, limit);
}

/** Builds Quill's daily revision plan from real learner history. Missing a day is never punished. */
export function buildRevisionPlan(data: LearnerData, now: Date = new Date()): RevisionPlan {
  const cards = dueCards(data.cards, now);
  const weakTopics = findWeakTopics(data);
  const studiedCourses = getActiveCourses(data);
  const recommendations: Recommendation[] = [];

  if (cards.length > 0) {
    recommendations.push({
      id: 'rec-cards',
      reason: 'due-cards',
      title: `Review ${Math.min(cards.length, 15)} flashcard${Math.min(cards.length, 15) === 1 ? '' : 's'}`,
      detail: 'Active recall works best when it is little and often. Start with the cards due today.',
      count: Math.min(cards.length, 15),
    });
  }
  for (const w of weakTopics.slice(0, 2)) {
    recommendations.push({
      id: `rec-weak-${w.courseId}-${w.topicId}`,
      reason: 'weak-topic',
      title: `Practise ${w.title}`,
      detail: `Your recent accuracy here is ${Math.round(w.accuracy * 100)}%. A short practice set will help it stick.`,
      courseId: w.courseId,
      topicId: w.topicId,
    });
  }
  if (studiedCourses.length > 0) {
    recommendations.push({
      id: 'rec-quiz',
      reason: 'quick-quiz',
      title: 'Take a mixed quick quiz',
      detail: '8 questions across your subjects. Great for keeping earlier topics fresh.',
      count: 8,
    });
    const withMock = studiedCourses.find((c) => getPathTopics(c).length >= 2) ?? studiedCourses[0];
    if (withMock) {
      recommendations.push({
        id: 'rec-mock',
        reason: 'mock',
        title: `Try a mock paper: ${withMock.title}`,
        detail: 'Timed practice in exam style, built from original Atlas questions.',
        courseId: withMock.id,
      });
    }
  }
  if (recommendations.length === 0) {
    recommendations.push({
      id: 'rec-start',
      reason: 'start',
      title: 'Start a lesson to unlock revision',
      detail: 'Quill builds your revision plan from the lessons and quizzes you finish.',
    });
  }
  return {
    dueCount: cards.length,
    cards: cards.slice(0, 30),
    weakTopics,
    studiedCourses,
    recommendations,
    totalCards: Object.keys(data.cards).length,
  };
}

/** Short label used on cards and in revision guidance. */
export function subjectNameForCourse(courseId: string): string {
  const c = getCourse(courseId);
  return c ? getSubjectFor(c).name : 'Subject';
}
