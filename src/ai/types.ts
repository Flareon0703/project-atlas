import type { Course, Lesson, Question, Topic } from '../content/types';

export type AiMode = 'explain' | 'hint' | 'practice' | 'feedback' | 'plan' | 'chat';

export interface TutorRequest {
  mode: AiMode;
  tutorId: string;
  /** The learner's own words. Used for context; never sent anywhere in offline mode. */
  message?: string;
  context: {
    courseId?: string;
    course?: Course;
    topic?: Topic;
    lesson?: Lesson;
    question?: Question;
    learnerAnswer?: string;
    markCorrect?: boolean;
    weakTopics?: string[];
    stageLabel?: string;
    specLabel?: string;
    subjectName?: string;
  };
}

export interface PracticeItem {
  prompt: string;
  answer: string;
  explanation: string;
}

export interface TutorResponse {
  tutorId: string;
  source: 'offline' | 'ai';
  text: string;
  practice?: PracticeItem[];
  /** Shown when an online provider failed and the offline tutor answered instead. */
  notice?: string;
}
