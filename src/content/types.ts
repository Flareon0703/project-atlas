import type { NationId, QualificationId, VerificationStatus } from '../curriculum/types';

/** The eight character expressions that every tutor artwork supports. */
export type TutorExpression =
  | 'idle'
  | 'speaking'
  | 'explaining'
  | 'thinking'
  | 'happy'
  | 'excited'
  | 'celebration'
  | 'supportive';

/* ------------------------------------------------------------------ */
/* Visual widgets (original interactive diagrams used in lessons)      */
/* ------------------------------------------------------------------ */

export type WidgetSpec =
  | { widget: 'fractionBar'; parts: number; shaded: number; label?: string; compare?: { parts: number; shaded: number; label?: string } }
  | { widget: 'numberLine'; min: number; max: number; ticks: number; marks?: { value: number; label: string }[] }
  | { widget: 'percentGrid'; shaded: number; label?: string }
  | { widget: 'particles'; initial?: 'solid' | 'liquid' | 'gas'; interactive?: boolean }
  | { widget: 'cell'; animal?: boolean; interactive?: boolean }
  | { widget: 'atom'; symbol: string; element: string; protons: number; neutrons: number; electrons: number; shells: number[] }
  | { widget: 'timeline'; events: { when: string; text: string }[] }
  | { widget: 'ratioBar'; partsA: number; partsB: number; labelA?: string; labelB?: string }
  | { widget: 'angle'; degrees: number; label?: string };

/* ------------------------------------------------------------------ */
/* Lesson blocks                                                       */
/* ------------------------------------------------------------------ */

export type Block =
  | { type: 'text'; text: string }
  | { type: 'key'; title?: string; text: string }
  | { type: 'tip'; title?: string; text: string }
  | { type: 'warning'; title?: string; text: string }
  | { type: 'list'; items: string[]; ordered?: boolean }
  | { type: 'example'; title: string; steps: string[]; answer?: string }
  | { type: 'vocab'; terms: { term: string; meaning: string }[] }
  | { type: 'table'; headers: string[]; rows: string[][] }
  | { type: 'code'; language?: string; code: string; caption?: string }
  | { type: 'quote'; text: string; source?: string }
  | { type: 'visual'; spec: WidgetSpec; caption?: string }
  | { type: 'compare'; left: { title: string; items: string[] }; right: { title: string; items: string[] } };

/* ------------------------------------------------------------------ */
/* Questions and marking                                               */
/* ------------------------------------------------------------------ */

export interface QuestionBase {
  id: string;
  prompt: string;
  explanation: string;
  hint?: string;
  /** Origin of the question. All bundled Atlas questions are original: 'atlas'. */
  origin?: 'atlas' | 'ai';
}

export interface McqQuestion extends QuestionBase {
  type: 'mcq';
  options: string[];
  answer: number;
}

export interface MultiQuestion extends QuestionBase {
  type: 'multi';
  options: string[];
  answers: number[];
}

export interface TrueFalseQuestion extends QuestionBase {
  type: 'truefalse';
  answer: boolean;
}

export interface MatchQuestion extends QuestionBase {
  type: 'match';
  left: string[];
  right: string[];
  /** pairs[i] is the index in `right` that matches left[i]. */
  pairs: number[];
}

export interface OrderQuestion extends QuestionBase {
  type: 'order';
  items: string[];
  /** correctOrder[k] is the index in `items` that belongs at position k. */
  correctOrder: number[];
}

export interface FillBlank {
  answers: string[];
  numeric?: boolean;
  tolerance?: number;
}

export interface FillQuestion extends QuestionBase {
  type: 'fill';
  /** Use [[1]], [[2]] ... to mark the gaps. */
  template: string;
  blanks: FillBlank[];
}

export interface NumericQuestion extends QuestionBase {
  type: 'numeric';
  answer: number;
  tolerance?: number;
  unit?: string;
}

export interface WrittenPoint {
  text: string;
  accepted: string[];
}

export interface WrittenQuestion extends QuestionBase {
  type: 'written';
  marks: number;
  markScheme: WrittenPoint[];
  requiredCount?: number;
  minWords?: number;
  modelAnswer: string;
}

export interface ExtendedBand {
  level: string;
  marks: number;
  descriptor: string;
  signals: string[];
}

export interface ExtendedQuestion extends QuestionBase {
  type: 'extended';
  marks: number;
  bands: ExtendedBand[];
  minWords?: number;
  modelAnswer: string;
  guidance: string;
}

export type Question =
  | McqQuestion
  | MultiQuestion
  | TrueFalseQuestion
  | MatchQuestion
  | OrderQuestion
  | FillQuestion
  | NumericQuestion
  | WrittenQuestion
  | ExtendedQuestion;

export type QuestionType = Question['type'];

export type Response =
  | { type: 'mcq'; index: number | null }
  | { type: 'multi'; indices: number[] }
  | { type: 'truefalse'; value: boolean | null }
  | { type: 'match'; pairs: Record<number, number> }
  | { type: 'order'; order: number[] }
  | { type: 'fill'; values: string[] }
  | { type: 'numeric'; value: string }
  | { type: 'written'; text: string }
  | { type: 'extended'; text: string };

export interface MarkResult {
  /** True only when full marks are awarded. */
  correct: boolean;
  awarded: number;
  max: number;
  ratio: number;
  feedback: string;
  detail?: string;
  band?: string;
  matched?: string[];
  missed?: string[];
  /** Written answers are auto-marked as a guide and should be checked against the mark scheme. */
  needsSelfCheck?: boolean;
}

/* ------------------------------------------------------------------ */
/* Lessons, topics and courses                                         */
/* ------------------------------------------------------------------ */

export interface LessonPage {
  id: string;
  kind: 'teach' | 'example' | 'practice' | 'quiz' | 'recap';
  title: string;
  minutes?: number;
  /** Spoken and displayed tutor dialogue for this page. */
  tutorLine?: string;
  blocks?: Block[];
  questions?: Question[];
}

export interface ExplainerScene {
  caption: string;
  visual: WidgetSpec;
  seconds?: number;
}

/** An original animated explainer with captions, transcript and optional narration. */
export interface Explainer {
  title: string;
  description: string;
  scenes: ExplainerScene[];
}

export interface Flashcard {
  front: string;
  back: string;
}

export interface Lesson {
  id: string;
  title: string;
  subtitle?: string;
  objective: string;
  minutes: number;
  tutorId?: string;
  status: VerificationStatus;
  lastReviewed?: string;
  videoNote?: string;
  explainer?: Explainer;
  pages: LessonPage[];
  flashcards?: Flashcard[];
  vocabulary?: { term: string; meaning: string }[];
  /** Vocabulary used by published lesson files (same shape as `vocabulary`). */
  vocab?: { term: string; meaning: string }[];
  specObjectives?: string[];
}

export interface Checkpoint {
  title: string;
  passMark: number;
  minutes?: number;
  questions: Question[];
}

export interface Topic {
  id: string;
  title: string;
  strand: string;
  yearHint?: string;
  description: string;
  objectives: string[];
  prerequisites?: string[];
  skills?: string[];
  status: VerificationStatus;
  lastReviewed?: string;
  kind?: 'statutory' | 'qualification' | 'enrichment';
  /** Optional tutor override for this topic. */
  tutorId?: string;
  /** specId -> the strand or section of that specification this topic covers. */
  specRefs?: Record<string, string>;
  lessons: Lesson[];
  checkpoint?: Checkpoint;
  booster?: Question[];
  sources?: string[];
}

export interface Course {
  id: string;
  nation: NationId;
  stageId: string;
  subjectId: string;
  title: string;
  subtitle?: string;
  description: string;
  group?: string;
  tutorId: string;
  qualification?: QualificationId;
  specs?: string[];
  yearHint?: string;
  topics: Topic[];
  status: VerificationStatus;
  lastReviewed?: string;
  sources?: string[];
}

export const REVIEW_DATE = '2026-12-25';
