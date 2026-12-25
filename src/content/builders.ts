import type {
  Block,
  Checkpoint,
  Course,
  Explainer,
  ExtendedQuestion,
  FillBlank,
  FillQuestion,
  Flashcard,
  Lesson,
  LessonPage,
  MatchQuestion,
  McqQuestion,
  MultiQuestion,
  NumericQuestion,
  OrderQuestion,
  Topic,
  TrueFalseQuestion,
  WrittenQuestion,
} from './types';
import type { NationId, QualificationId, VerificationStatus } from '../curriculum/types';

export { REVIEW_DATE } from './types';

/* -------------------------- question builders -------------------------- */

type Extra = { hint?: string; explanation?: string };

export const mcq = (id: string, prompt: string, options: string[], answer: number, explanation: string, hint?: string): McqQuestion => ({
  id, type: 'mcq', prompt, options, answer, explanation, hint, origin: 'atlas',
});

export const multi = (id: string, prompt: string, options: string[], answers: number[], explanation: string, hint?: string): MultiQuestion => ({
  id, type: 'multi', prompt, options, answers, explanation, hint, origin: 'atlas',
});

export const tf = (id: string, prompt: string, answer: boolean, explanation: string, hint?: string): TrueFalseQuestion => ({
  id, type: 'truefalse', prompt, answer, explanation, hint, origin: 'atlas',
});

export const match = (id: string, prompt: string, left: string[], right: string[], pairs: number[], explanation: string, hint?: string): MatchQuestion => ({
  id, type: 'match', prompt, left, right, pairs, explanation, hint, origin: 'atlas',
});

export const order = (id: string, prompt: string, items: string[], correctOrder: number[], explanation: string, hint?: string): OrderQuestion => ({
  id, type: 'order', prompt, items, correctOrder, explanation, hint, origin: 'atlas',
});

/**
 * Fill-in-the-blank builder. Supports two forms:
 *   fill(id, prompt, template, blanks, explanation?, hint?)   // template contains [[1]], [[2]] ...
 *   fill(id, promptWithGaps, blanks, explanation?, hint?)     // the prompt itself contains [[1]] markers
 */
export function fill(
  id: string,
  prompt: string,
  template: string | (string[] | FillBlank)[],
  blanks: (string[] | FillBlank)[] | string,
  explanation?: string,
  hint?: string,
): FillQuestion {
  const shortForm = Array.isArray(template);
  const finalTemplate = shortForm ? prompt : (template as string);
  const finalBlanks = (shortForm ? template : blanks) as (string[] | FillBlank)[];
  const finalExplanation = shortForm ? (blanks as string) : (explanation ?? '');
  return {
    id,
    type: 'fill',
    prompt,
    template: finalTemplate,
    blanks: finalBlanks.map((b) => (Array.isArray(b) ? { answers: b } : b)),
    explanation: finalExplanation,
    hint,
    origin: 'atlas',
  };
}

export const num = (id: string, prompt: string, answer: number, explanation: string, extra?: { tolerance?: number; unit?: string; hint?: string }): NumericQuestion => ({
  id, type: 'numeric', prompt, answer, tolerance: extra?.tolerance ?? 0.001, unit: extra?.unit, explanation, hint: extra?.hint, origin: 'atlas',
});

export const written = (
  id: string,
  prompt: string,
  marks: number,
  markScheme: { text: string; accepted: string[] }[],
  modelAnswer: string,
  explanation: string,
  extra?: Extra & { requiredCount?: number; minWords?: number },
): WrittenQuestion => ({
  id, type: 'written', prompt, marks, markScheme, modelAnswer, explanation,
  requiredCount: extra?.requiredCount ?? marks, minWords: extra?.minWords, hint: extra?.hint, origin: 'atlas',
});

export const extended = (
  id: string,
  prompt: string,
  marks: number,
  bands: ExtendedQuestion['bands'],
  modelAnswer: string,
  guidance: string,
  explanation: string,
  extra?: Extra & { minWords?: number },
): ExtendedQuestion => ({
  id, type: 'extended', prompt, marks, bands, modelAnswer, guidance, explanation,
  minWords: extra?.minWords, hint: extra?.hint, origin: 'atlas',
});

/* --------------------------- block shorthands -------------------------- */

export const p = (text: string): Block => ({ type: 'text', text });
export const key = (text: string, title?: string): Block => ({ type: 'key', text, title });
export const tip = (text: string, title?: string): Block => ({ type: 'tip', text, title });
export const warn = (text: string, title?: string): Block => ({ type: 'warning', text, title });
export const ul = (items: string[]): Block => ({ type: 'list', items });
export const ol = (items: string[]): Block => ({ type: 'list', items, ordered: true });
export const eg = (title: string, steps: string[], answer?: string): Block => ({ type: 'example', title, steps, answer });
export const vocab = (terms: [string, string][]): Block => ({ type: 'vocab', terms: terms.map(([term, meaning]) => ({ term, meaning })) });
export const table = (headers: string[], rows: string[][]): Block => ({ type: 'table', headers, rows });
export const code = (src: string, caption?: string, language = 'python'): Block => ({ type: 'code', code: src, caption, language });
export const quote = (text: string, source?: string): Block => ({ type: 'quote', text, source });
export const visual = (spec: Extract<Block, { type: 'visual' }>['spec'], caption?: string): Block => ({ type: 'visual', spec, caption });
export const compare = (left: { title: string; items: string[] }, right: { title: string; items: string[] }): Block => ({ type: 'compare', left, right });
export const pg = (id: string, kind: LessonPage['kind'], title: string, data: Omit<LessonPage, 'id' | 'kind' | 'title'>): LessonPage => ({ id, kind, title, ...data });
export const fc = (front: string, back: string): Flashcard => ({ front, back });
export const explainer = (title: string, description: string, scenes: Explainer['scenes']): Explainer => ({ title, description, scenes });

/* --------------------------- topic / course builders ------------------- */

export interface SkeletonTopicInput {
  id: string;
  title: string;
  strand: string;
  objectives: string[];
  description?: string;
  yearHint?: string;
  status?: VerificationStatus;
  prerequisites?: string[];
  skills?: string[];
  specRefs?: Record<string, string>;
  kind?: Topic['kind'];
}

/** A curriculum-mapped topic that does not yet have published lessons. */
export function mappedTopic(input: SkeletonTopicInput): Topic {
  return {
    id: input.id,
    title: input.title,
    strand: input.strand,
    yearHint: input.yearHint,
    description: input.description ?? 'Curriculum requirement mapped. Lessons are being planned for this topic.',
    objectives: input.objectives,
    prerequisites: input.prerequisites,
    skills: input.skills,
    status: input.status ?? 'in-development',
    kind: input.kind ?? 'qualification',
    specRefs: input.specRefs,
    lessons: [],
  };
}

export function mt(
  id: string,
  title: string,
  strand: string,
  objectives: string[],
  extra?: Partial<SkeletonTopicInput>,
): Topic {
  return mappedTopic({ id, title, strand, objectives, ...extra });
}

export interface CourseInput {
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
  sources?: string[];
  status?: VerificationStatus;
  lastReviewed?: string;
}

export function course(input: CourseInput): Course {
  const lessons = input.topics.flatMap((t) => t.lessons);
  const published = lessons.filter((l) => l.status === 'published' || l.status === 'verified');
  const status: VerificationStatus =
    input.status ?? (published.length > 0 ? 'published' : input.topics.some((t) => t.status !== 'not-researched') ? 'mapped' : 'researching');
  // Map-only statuses reflect the workflow: a course with no published lessons never claims to be published.
  return { ...input, status, lastReviewed: input.lastReviewed };
}

export type { Checkpoint, Lesson, Topic };
