import { describe, it, expect } from 'vitest';
import { buildCoursePath, canOpenLesson, canOpenCheckpoint } from './progress';
import type { Course, Lesson, Topic } from '../content/types';
import type { CourseProgress } from '../state/types';

function lesson(id: string, status: Lesson['status'] = 'published'): Lesson {
  return {
    id,
    title: `Lesson ${id}`,
    objective: `Learn ${id}`,
    minutes: 5,
    status,
    pages: [{ id: `${id}-p1`, kind: 'teach', title: 'Start', blocks: [{ type: 'text', text: 'Hello' }] }],
  };
}

function topic(id: string, lessons: Lesson[]): Topic {
  return {
    id,
    title: `Topic ${id}`,
    strand: 'Strand',
    description: 'A topic.',
    objectives: ['Objective one'],
    status: 'published',
    lessons,
    checkpoint: { title: `Checkpoint ${id}`, passMark: 70, questions: [] },
  };
}

const course: Course = {
  id: 'test-course',
  nation: 'england',
  stageId: 'eng-ks2',
  subjectId: 'maths',
  title: 'Test course',
  description: 'A course for tests.',
  tutorId: 'felix',
  status: 'published',
  topics: [topic('t1', [lesson('l1'), lesson('l2')]), topic('t2', [lesson('l3'), lesson('l4')])],
};

const now = '2026-12-25T10:00:00.000Z';
const done = { status: 'completed' as const, pageIndex: 0, attempts: 1, completedAt: now, updatedAt: now };

describe('buildCoursePath', () => {
  it('unlocks only the first lesson of the first topic for a new learner', () => {
    const path = buildCoursePath(course, undefined);
    expect(path.totalLessons).toBe(4);
    expect(path.completedLessons).toBe(0);
    expect(path.percent).toBe(0);
    expect(path.topics[0].unlocked).toBe(true);
    expect(path.topics[1].unlocked).toBe(false);
    expect(path.topics[0].lessons[0].state).toBe('available');
    expect(path.topics[0].lessons[1].state).toBe('locked');
    expect(path.topics[1].lessons[0].state).toBe('locked');
    expect(path.next).toEqual({ topicId: 't1', lessonId: 'l1' });
    expect(canOpenLesson(path, 't1', 'l1')).toBe(true);
    expect(canOpenLesson(path, 't1', 'l2')).toBe(false);
    expect(canOpenLesson(path, 't2', 'l3')).toBe(false);
    expect(canOpenCheckpoint(path, 't1')).toBe(false);
  });

  it('unlocks the next lesson after completing the first', () => {
    const cp: CourseProgress = { topics: { t1: { lessons: { l1: done } } }, startedAt: now };
    const path = buildCoursePath(course, cp);
    expect(path.completedLessons).toBe(1);
    expect(path.percent).toBe(0.25);
    expect(path.topics[0].lessons[0].state).toBe('completed');
    expect(path.topics[0].lessons[1].state).toBe('available');
    expect(path.next).toEqual({ topicId: 't1', lessonId: 'l2' });
    expect(canOpenLesson(path, 't1', 'l1')).toBe(true); // completed lessons stay open
    expect(canOpenCheckpoint(path, 't1')).toBe(false);
  });

  it('keeps in-progress lessons open and reports them as in progress', () => {
    const cp: CourseProgress = {
      topics: { t1: { lessons: { l1: { status: 'in-progress', pageIndex: 1, attempts: 0, updatedAt: now } } } },
      startedAt: now,
    };
    const path = buildCoursePath(course, cp);
    expect(path.topics[0].lessons[0].state).toBe('in-progress');
    expect(path.next).toEqual({ topicId: 't1', lessonId: 'l1' });
    expect(canOpenLesson(path, 't1', 'l1')).toBe(true);
  });

  it('unlocks the checkpoint when every lesson in the topic is complete', () => {
    const cp: CourseProgress = { topics: { t1: { lessons: { l1: done, l2: done } } }, startedAt: now };
    const path = buildCoursePath(course, cp);
    expect(path.topics[0].checkpointUnlocked).toBe(true);
    expect(path.topics[0].checkpointPassed).toBe(false);
    expect(path.topics[1].unlocked).toBe(false);
    expect(path.next).toEqual({ topicId: 't1', checkpoint: true });
    expect(canOpenCheckpoint(path, 't1')).toBe(true);
    expect(canOpenCheckpoint(path, 't2')).toBe(false);
  });

  it('unlocks the next topic once the checkpoint is passed', () => {
    const cp: CourseProgress = {
      topics: { t1: { lessons: { l1: done, l2: done }, checkpoint: { bestPercent: 80, lastPercent: 80, passed: true, attempts: 1, lastAt: now, missedQuestionIds: [] } } },
      startedAt: now,
    };
    const path = buildCoursePath(course, cp);
    expect(path.topics[0].checkpointPassed).toBe(true);
    expect(path.topics[1].unlocked).toBe(true);
    expect(path.topics[1].lessons[0].state).toBe('available');
    expect(path.topics[1].lessons[1].state).toBe('locked');
    expect(path.next).toEqual({ topicId: 't2', lessonId: 'l3' });
    expect(canOpenLesson(path, 't2', 'l3')).toBe(true);
    expect(canOpenLesson(path, 't2', 'l4')).toBe(false);
    expect(path.completedLessons).toBe(2);
    expect(path.percent).toBe(0.5);
  });

  it('a failed checkpoint keeps the next topic locked but lets the learner retake', () => {
    const cp: CourseProgress = {
      topics: { t1: { lessons: { l1: done, l2: done }, checkpoint: { bestPercent: 40, lastPercent: 40, passed: false, attempts: 1, lastAt: now, missedQuestionIds: ['q1'] } } },
      startedAt: now,
    };
    const path = buildCoursePath(course, cp);
    expect(path.topics[0].checkpointPassed).toBe(false);
    expect(path.topics[1].unlocked).toBe(false);
    expect(canOpenCheckpoint(path, 't1')).toBe(true);
    expect(path.next).toEqual({ topicId: 't1', checkpoint: true });
  });

  it('returns 100 percent and no next step when everything is complete', () => {
    const passed = { bestPercent: 90, lastPercent: 90, passed: true, attempts: 1, lastAt: now, missedQuestionIds: [] };
    const cp: CourseProgress = {
      topics: {
        t1: { lessons: { l1: done, l2: done }, checkpoint: passed },
        t2: { lessons: { l3: done, l4: done }, checkpoint: passed },
      },
      startedAt: now,
    };
    const path = buildCoursePath(course, cp);
    expect(path.completedLessons).toBe(4);
    expect(path.percent).toBe(1);
    expect(path.next).toBeUndefined();
  });

  it('handles a course with no published lessons gracefully', () => {
    const empty: Course = { ...course, topics: [topic('t1', [lesson('l1', 'in-development')])] };
    const path = buildCoursePath(empty, undefined);
    expect(path.topics).toHaveLength(0);
    expect(path.totalLessons).toBe(0);
    expect(path.percent).toBe(0);
    expect(path.next).toBeUndefined();
  });

  it('treats a topic without a checkpoint as passed once its lessons are complete', () => {
    const noCp: Course = {
      ...course,
      topics: [{ ...topic('t1', [lesson('l1')]), checkpoint: undefined }, topic('t2', [lesson('l2')])],
    };
    const cp: CourseProgress = { topics: { t1: { lessons: { l1: done } } }, startedAt: now };
    const path = buildCoursePath(noCp, cp);
    expect(path.topics[0].checkpointUnlocked).toBe(false);
    expect(path.topics[1].unlocked).toBe(true);
    expect(path.topics[1].lessons[0].state).toBe('available');
  });
});
