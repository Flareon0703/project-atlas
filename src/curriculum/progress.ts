import type { Course, Lesson, Topic } from '../content/types';
import type { CourseProgress, LessonProgress, TopicProgress } from '../state/types';
import { getPathTopics, isLessonLearnable } from './catalog';

export type LessonState = 'locked' | 'available' | 'in-progress' | 'completed';

export interface LessonNode {
  lesson: Lesson;
  index: number;
  state: LessonState;
  progress?: LessonProgress;
}

export interface TopicNode {
  topic: Topic;
  index: number;
  unlocked: boolean;
  checkpointUnlocked: boolean;
  checkpointPassed: boolean;
  lessons: LessonNode[];
  completedLessons: number;
  totalLessons: number;
}

export interface CoursePath {
  topics: TopicNode[];
  totalLessons: number;
  completedLessons: number;
  percent: number;
  next?: { topicId: string; lessonId?: string; checkpoint?: boolean };
  currentTopicIndex: number;
}

function topicPassed(topic: Topic, tp: TopicProgress | undefined): boolean {
  if (!tp) return false;
  const allDone = topic.lessons.filter(isLessonLearnable).every((l) => tp.lessons[l.id]?.status === 'completed');
  if (!allDone) return false;
  if (!topic.checkpoint) return true;
  return Boolean(tp.checkpoint?.passed);
}

/**
 * Derive the Duolingo-style path state from saved progress.
 * - The first learnable topic is always unlocked.
 * - Lessons unlock in order; completed lessons can always be revisited.
 * - The checkpoint unlocks when every lesson in the topic is complete.
 * - Passing the checkpoint unlocks the next topic. Mistakes never lock a learner out of practice.
 */
export function buildCoursePath(course: Course, cp: CourseProgress | undefined, specId?: string): CoursePath {
  const pathTopics = getPathTopics(course, specId);
  let previousPassed = true;
  let totalLessons = 0;
  let completedLessons = 0;
  let next: CoursePath['next'];
  let currentTopicIndex = 0;
  let foundCurrent = false;

  const topics: TopicNode[] = pathTopics.map((topic, index) => {
    const tp = cp?.topics[topic.id];
    const unlocked = index === 0 ? true : previousPassed;
    if (unlocked && !foundCurrent) {
      currentTopicIndex = index;
    }
    const learnable = topic.lessons.filter(isLessonLearnable);
    let prevLessonDone = true;
    const lessons: LessonNode[] = topic.lessons.map((lesson, li) => {
      if (!isLessonLearnable(lesson)) {
        return { lesson, index: li, state: 'locked' as LessonState, progress: tp?.lessons[lesson.id] };
      }
      const prog = tp?.lessons[lesson.id];
      let state: LessonState;
      if (prog?.status === 'completed') state = 'completed';
      else if (!unlocked || !prevLessonDone) state = 'locked';
      else if (prog?.status === 'in-progress') state = 'in-progress';
      else state = 'available';

      if (state === 'completed') {
        completedLessons += 1;
      } else if (unlocked && !next && state !== 'locked') {
        next = { topicId: topic.id, lessonId: lesson.id };
        if (!foundCurrent) {
          currentTopicIndex = index;
          foundCurrent = true;
        }
      }
      if (isLessonLearnable(lesson)) {
        totalLessons += 1;
        prevLessonDone = state === 'completed';
      }
      return { lesson, index: li, state, progress: prog };
    });

    const topicLearnableDone = learnable.length > 0 && learnable.every((l) => tp?.lessons[l.id]?.status === 'completed');
    const checkpointUnlocked = unlocked && topicLearnableDone && Boolean(topic.checkpoint);
    const checkpointPassed = Boolean(tp?.checkpoint?.passed);
    if (unlocked && !next && checkpointUnlocked && !checkpointPassed) {
      next = { topicId: topic.id, checkpoint: true };
      if (!foundCurrent) {
        currentTopicIndex = index;
        foundCurrent = true;
      }
    }
    const passed = topicPassed(topic, tp);
    previousPassed = previousPassed && passed;

    return {
      topic,
      index,
      unlocked,
      checkpointUnlocked,
      checkpointPassed,
      lessons,
      completedLessons: learnable.filter((l) => tp?.lessons[l.id]?.status === 'completed').length,
      totalLessons: learnable.length,
    };
  });

  return {
    topics,
    totalLessons,
    completedLessons,
    percent: totalLessons > 0 ? completedLessons / totalLessons : 0,
    next,
    currentTopicIndex,
  };
}

/** True when the next lesson is unlocked and may be opened. */
export function canOpenLesson(path: CoursePath, topicId: string, lessonId: string): boolean {
  const t = path.topics.find((n) => n.topic.id === topicId);
  if (!t || !t.unlocked) return false;
  const l = t.lessons.find((n) => n.lesson.id === lessonId);
  return Boolean(l && l.state !== 'locked');
}

export function canOpenCheckpoint(path: CoursePath, topicId: string): boolean {
  const t = path.topics.find((n) => n.topic.id === topicId);
  return Boolean(t && t.checkpointUnlocked);
}
