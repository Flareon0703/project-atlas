import { describe, it, expect } from 'vitest';
import { scheduleCard, isCardDue, dueCards, buildCardStates, cardAccuracy } from './srs';
import type { FlashcardState } from '../state/types';
import type { Lesson } from '../content/types';

const now = new Date('2026-12-25T10:00:00.000Z');

function card(overrides: Partial<FlashcardState> = {}): FlashcardState {
  return {
    id: 'card-1',
    courseId: 'c',
    topicId: 't',
    lessonId: 'l',
    front: 'Q',
    back: 'A',
    ease: 2.5,
    interval: 0,
    dueAt: now.toISOString(),
    reps: 0,
    lapses: 0,
    ...overrides,
  };
}

describe('spaced repetition scheduler', () => {
  it('schedules a new card one day ahead after "good"', () => {
    const next = scheduleCard(card(), 'good', now);
    expect(next.interval).toBe(1);
    expect(next.reps).toBe(1);
    expect(next.lapses).toBe(0);
    expect(next.ease).toBe(2.5);
    expect(new Date(next.dueAt).getTime() - now.getTime()).toBe(86400000);
    expect(next.lastReviewedAt).toBe(now.toISOString());
  });

  it('gives "easy" cards a longer first gap and raises ease', () => {
    const next = scheduleCard(card(), 'easy', now);
    expect(next.interval).toBe(3);
    expect(next.ease).toBeGreaterThan(2.5);
    expect(next.ease).toBeLessThanOrEqual(2.8);
  });

  it('re-queues "again" cards soon and records a lapse without resetting ease harshly', () => {
    const learned = card({ ease: 2.5, interval: 10, reps: 4 });
    const next = scheduleCard(learned, 'again', now);
    expect(next.interval).toBe(0);
    expect(next.lapses).toBe(1);
    expect(next.ease).toBe(2.3);
    expect(new Date(next.dueAt).getTime() - now.getTime()).toBe(10 * 60000);
    expect(next.reps).toBe(5);
  });

  it('shrinks the gap on "hard" but keeps it at least one day', () => {
    const next = scheduleCard(card({ interval: 5 }), 'hard', now);
    expect(next.interval).toBe(6);
    expect(next.ease).toBeLessThan(2.5);
    const first = scheduleCard(card({ interval: 0 }), 'hard', now);
    expect(first.interval).toBe(1);
  });

  it('grows the interval on repeated "good" and caps it at 180 days', () => {
    let c = card();
    c = scheduleCard(c, 'good', now);
    expect(c.interval).toBe(1);
    c = scheduleCard(c, 'good', now);
    expect(c.interval).toBe(3);
    c = scheduleCard(c, 'good', now);
    expect(c.interval).toBe(8);
    const huge = scheduleCard(card({ interval: 170 }), 'good', now);
    expect(huge.interval).toBe(180);
  });

  it('never lets ease fall below 1.3', () => {
    let c = card({ ease: 1.3 });
    for (let i = 0; i < 10; i += 1) c = scheduleCard(c, 'again', now);
    expect(c.ease).toBe(1.3);
  });

  it('a missed day never resets a card', () => {
    const next = scheduleCard(card({ interval: 20, dueAt: '2026-01-01T00:00:00.000Z' }), 'good', now);
    expect(next.interval).toBe(50);
    expect(next.lapses).toBe(0);
  });
});

describe('due cards', () => {
  it('identifies cards that are due', () => {
    expect(isCardDue(card({ dueAt: '2026-12-24T00:00:00.000Z' }), now)).toBe(true);
    expect(isCardDue(card({ dueAt: '2026-12-26T00:00:00.000Z' }), now)).toBe(false);
  });

  it('returns due cards oldest first', () => {
    const cards = {
      a: card({ id: 'a', dueAt: '2026-12-25T09:00:00.000Z' }),
      b: card({ id: 'b', dueAt: '2026-12-20T09:00:00.000Z' }),
      c: card({ id: 'c', dueAt: '2026-12-30T09:00:00.000Z' }),
    };
    expect(dueCards(cards, now).map((x) => x.id)).toEqual(['b', 'a']);
  });
});

describe('buildCardStates', () => {
  it('creates one due card per lesson flashcard with stable ids', () => {
    const lesson: Lesson = {
      id: 'l1',
      title: 'L',
      objective: 'o',
      minutes: 5,
      status: 'published',
      pages: [],
      flashcards: [
        { front: 'F1', back: 'B1' },
        { front: 'F2', back: 'B2' },
      ],
    };
    const cards = buildCardStates('course', 'topic', lesson, now);
    expect(cards).toHaveLength(2);
    expect(cards[0].id).toBe('course:topic:l1:0');
    expect(cards[1].id).toBe('course:topic:l1:1');
    expect(cards.every((c) => isCardDue(c, now))).toBe(true);
    expect(cards.every((c) => c.ease === 2.5 && c.reps === 0)).toBe(true);
  });

  it('returns an empty list for lessons without flashcards', () => {
    const lesson: Lesson = { id: 'l2', title: 'L', objective: 'o', minutes: 5, status: 'published', pages: [] };
    expect(buildCardStates('c', 't', lesson, now)).toEqual([]);
  });
});

describe('cardAccuracy', () => {
  it('returns null with no sessions and a ratio otherwise', () => {
    expect(cardAccuracy([])).toBeNull();
    expect(cardAccuracy([{ cards: 10, correct: 8 }, { cards: 10, correct: 6 }])).toBeCloseTo(0.7);
  });
});
