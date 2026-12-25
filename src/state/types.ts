import type { NationId, QualificationId, VerificationStatus } from '../curriculum/types';

export interface SubjectChoice {
  courseId: string;
  subjectId: string;
  qualification?: QualificationId;
  specId?: string;
}

export interface LearnerProfile {
  createdAt: string;
  mode: 'school' | 'explore';
  nation: NationId;
  stageId?: string;
  yearOptionId?: string;
  yearLabel?: string;
  subjects: SubjectChoice[];
  goals: string[];
  dailyGoalMinutes: number;
  displayName?: string;
}

export interface AiSettings {
  provider: 'offline' | 'openai-compatible' | 'gemini';
  baseUrl?: string;
  apiKey?: string;
  model?: string;
}

export interface Settings {
  voiceMode: 'always' | 'on-request' | 'muted';
  speechRate: number;
  speechVolume: number;
  voiceOverrides: Record<string, string>;
  textScale: 'standard' | 'large' | 'xlarge';
  dyslexiaFont: boolean;
  highContrast: boolean;
  reducedMotion: boolean;
  profileFrame: string;
  ai: AiSettings;
  /** SHA-256 hex of the local Editor Studio passphrase. Never a real server-side secret. */
  adminHash?: string;
}

export interface LessonProgress {
  status: 'in-progress' | 'completed';
  pageIndex: number;
  attempts: number;
  bestScore?: number;
  completedAt?: string;
  updatedAt: string;
}

export interface CheckpointProgress {
  bestPercent: number;
  lastPercent: number;
  passed: boolean;
  attempts: number;
  lastAt: string;
  missedQuestionIds: string[];
}

export interface TopicProgress {
  lessons: Record<string, LessonProgress>;
  checkpoint?: CheckpointProgress;
  boosterCompleted?: boolean;
}

export interface CourseProgress {
  topics: Record<string, TopicProgress>;
  lastLesson?: { topicId: string; lessonId: string; at: string };
  startedAt: string;
}

export interface QuestionStat {
  questionId: string;
  prompt: string;
  seen: number;
  correct: number;
  lastCorrect: boolean;
  lastSeenAt: string;
  courseId: string;
  topicId: string;
  lessonId?: string;
}

export interface FlashcardState {
  id: string;
  courseId: string;
  topicId: string;
  lessonId: string;
  front: string;
  back: string;
  ease: number;
  interval: number;
  dueAt: string;
  reps: number;
  lapses: number;
  lastReviewedAt?: string;
}

export type AttemptKind = 'quiz' | 'checkpoint' | 'booster' | 'quick-quiz' | 'mock' | 'diagnostic';

export interface AttemptRecord {
  at: string;
  kind: AttemptKind;
  courseId: string;
  topicId?: string;
  lessonId?: string;
  percent: number;
  correct: number;
  total: number;
  minutes?: number;
}

export interface ActivityEntry {
  at: string;
  type: string;
  text: string;
  xp?: number;
  courseId?: string;
  topicId?: string;
}

export interface StudyNote {
  id: string;
  title: string;
  body: string;
  courseId?: string;
  updatedAt: string;
}

export interface MockResult {
  id: string;
  at: string;
  title: string;
  courseId?: string;
  percent: number;
  correct: number;
  total: number;
  minutes: number;
}

export interface RevisionSession {
  at: string;
  cards: number;
  correct: number;
  total: number;
}

export interface ChallengeState {
  progress: number;
  target: number;
  done: boolean;
  xpAwarded: boolean;
}

export interface LearnerData {
  schemaVersion: 1;
  profile: LearnerProfile | null;
  settings: Settings;
  xp: number;
  streak: { current: number; best: number; lastDay?: string };
  activeDays: string[];
  courses: Record<string, CourseProgress>;
  questionStats: Record<string, QuestionStat>;
  cards: Record<string, FlashcardState>;
  attempts: AttemptRecord[];
  activity: ActivityEntry[];
  achievements: Record<string, string>;
  challenges: Record<string, ChallengeState>;
  notes: StudyNote[];
  mocks: MockResult[];
  revisionSessions: RevisionSession[];
  /** Key -> status override. Keys: `topic:<courseId>:<topicId>` or `lesson:<courseId>:<topicId>:<lessonId>` */
  contentOverrides: Record<string, { status?: VerificationStatus; lastReviewed?: string; title?: string; objective?: string }>;
}

export const DEFAULT_SETTINGS: Settings = {
  voiceMode: 'on-request',
  speechRate: 1,
  speechVolume: 1,
  voiceOverrides: {},
  textScale: 'standard',
  dyslexiaFont: false,
  highContrast: false,
  reducedMotion: false,
  profileFrame: 'classic',
  ai: { provider: 'offline' },
};

export const SCHEMA_VERSION = 1 as const;

export function emptyData(): LearnerData {
  return {
    schemaVersion: SCHEMA_VERSION,
    profile: null,
    settings: { ...DEFAULT_SETTINGS, ai: { ...DEFAULT_SETTINGS.ai } },
    xp: 0,
    streak: { current: 0, best: 0 },
    activeDays: [],
    courses: {},
    questionStats: {},
    cards: {},
    attempts: [],
    activity: [],
    achievements: {},
    challenges: {},
    notes: [],
    mocks: [],
    revisionSessions: [],
    contentOverrides: {},
  };
}
