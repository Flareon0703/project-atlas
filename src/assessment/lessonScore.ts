export interface LessonScoreInput {
  /** Number of questions that were answered and marked. */
  answered: number;
  /** Total number of questions across all pages of the lesson. */
  totalQuestions: number;
  /** Marks awarded for the answered questions. */
  awarded: number;
  /** Maximum marks available for the answered questions. */
  max: number;
}

/**
 * Lesson score as a ratio from 0 to 1, used when a lesson is completed.
 * - A lesson with no questions counts as explored (ratio 1).
 * - Unanswered questions never earn credit: if any question is unanswered, or none were
 *   answered, the ratio is 0. The lesson player also blocks completion until every question
 *   has been answered, so honest feedback can never show an inflated score.
 */
export function lessonScoreRatio(input: LessonScoreInput): number {
  const { answered, totalQuestions, awarded, max } = input;
  if (totalQuestions <= 0) return 1;
  if (answered <= 0 || answered < totalQuestions || max <= 0) return 0;
  return Math.max(0, Math.min(1, awarded / max));
}
