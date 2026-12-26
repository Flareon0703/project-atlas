import type { Topic } from '../types';

/** One expanded topic: replaces the mapped-only topic with the same id inside a course. */
export interface TopicExpansion {
  courseId: string;
  topic: Topic;
}
