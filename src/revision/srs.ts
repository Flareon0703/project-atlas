import type { Lesson } from '../content/types';
import type { FlashcardState } from '../state/types';

export type CardGrade = 'again' | 'hard' | 'good' | 'easy';

export const GRADE_LABEL: Record<CardGrade, string> = {
  again: 'Again',
  hard: 'Hard',
  good: 'Good',
  easy: 'Easy',
};

const DAY_MS = 86400000;
const MAX_INTERVAL_DAYS = 180;

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

/** SM-2 inspired scheduler. Missing a day never resets a card; 'Again' re-queues it soon. */
export function scheduleCard(card: FlashcardState, grade: CardGrade, now: Date = new Date()): FlashcardState {
  const ease = card.ease > 0 ? card.ease : 2.5;
  const interval = Math.max(0, card.interval ?? 0);
  let nextEase = ease;
  let nextInterval: number;
  let lapses = card.lapses ?? 0;
  let dueAt: string;

  if (grade === 'again') {
    nextEase = Math.max(1.3, round2(ease - 0.2));
    nextInterval = 0;
    lapses += 1;
    dueAt = new Date(now.getTime() + 10 * 60000).toISOString();
  } else if (grade === 'hard') {
    nextEase = Math.max(1.3, round2(ease - 0.05));
    nextInterval = Math.min(MAX_INTERVAL_DAYS, Math.max(1, Math.round(Math.max(1, interval) * 1.2)));
    dueAt = new Date(now.getTime() + nextInterval * DAY_MS).toISOString();
  } else if (grade === 'good') {
    nextEase = round2(ease);
    nextInterval = Math.min(MAX_INTERVAL_DAYS, interval <= 0 ? 1 : Math.max(1, Math.round(interval * ease)));
    dueAt = new Date(now.getTime() + nextInterval * DAY_MS).toISOString();
  } else {
    nextEase = Math.min(2.8, round2(ease + 0.15));
    nextInterval = Math.min(MAX_INTERVAL_DAYS, interval <= 0 ? 3 : Math.max(2, Math.round(interval * ease * 1.3) + 1));
    dueAt = new Date(now.getTime() + nextInterval * DAY_MS).toISOString();
  }

  return {
    ...card,
    ease: nextEase,
    interval: nextInterval,
    dueAt,
    reps: (card.reps ?? 0) + 1,
    lapses,
    lastReviewedAt: now.toISOString(),
  };
}

export function isCardDue(card: FlashcardState, now: Date = new Date()): boolean {
  return new Date(card.dueAt).getTime() <= now.getTime();
}

export function dueCards(cards: Record<string, FlashcardState>, now: Date = new Date()): FlashcardState[] {
  return Object.values(cards)
    .filter((c) => isCardDue(c, now))
    .sort((a, b) => new Date(a.dueAt).getTime() - new Date(b.dueAt).getTime());
}

export function buildCardStates(courseId: string, topicId: string, lesson: Lesson, now: Date = new Date()): FlashcardState[] {
  const cards = lesson.flashcards ?? [];
  return cards.map((c, index) => ({
    id: `${courseId}:${topicId}:${lesson.id}:${index}`,
    courseId,
    topicId,
    lessonId: lesson.id,
    front: c.front,
    back: c.back,
    ease: 2.5,
    interval: 0,
    dueAt: now.toISOString(),
    reps: 0,
    lapses: 0,
  }));
}

export function cardAccuracy(sessions: { cards: number; correct: number }[]): number | null {
  const total = sessions.reduce((s, r) => s + r.cards, 0);
  if (total === 0) return null;
  return sessions.reduce((s, r) => s + r.correct, 0) / total;
}
