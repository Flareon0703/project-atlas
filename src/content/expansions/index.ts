import type { Course, Question, Topic } from '../types';
import type { TopicExpansion } from './types';
import { expW1 } from './exp-w1';
import { expW2 } from './exp-w2';
import { expW3 } from './exp-w3';
import { expW4 } from './exp-w4';
import { expW5 } from './exp-w5';
import { expW6 } from './exp-w6';
import { expW7 } from './exp-w7';
import { expN1 } from './exp-n1';
import { expN2 } from './exp-n2';
import { expN3 } from './exp-n3';
import { expN4 } from './exp-n4';
import { expN5 } from './exp-n5';
import { expN6 } from './exp-n6';
import { expE1 } from './exp-e1';
import { expE2 } from './exp-e2';
import { expE3 } from './exp-e3';
import { expE4 } from './exp-e4';
import { expE5 } from './exp-e5';
import { expE6 } from './exp-e6';
import { expE7 } from './exp-e7';
import { expE8 } from './exp-e8';
import { expE9 } from './exp-e9';
import { expE10 } from './exp-e10';
import { expE11 } from './exp-e11';
import { expE12 } from './exp-e12';
import { expS1 } from './exp-s1';
import { expS2 } from './exp-s2';
import { expS3 } from './exp-s3';
import { expS4 } from './exp-s4';
import { expS5 } from './exp-s5';
import { expS6 } from './exp-s6';
import { expS7 } from './exp-s7';
import { expS8 } from './exp-s8';

export type { TopicExpansion } from './types';

/** Every expansion file. Each file owns its courses; order does not matter. */
export const EXPANSIONS: TopicExpansion[] = [
  ...expW1,
  ...expW2,
  ...expW3,
  ...expW4,
  ...expW5,
  ...expW6,
  ...expW7,
  ...expN1,
  ...expN2,
  ...expN3,
  ...expN4,
  ...expN5,
  ...expN6,
  ...expE1,
  ...expE2,
  ...expE3,
  ...expE4,
  ...expE5,
  ...expE6,
  ...expE7,
  ...expE8,
  ...expE9,
  ...expE10,
  ...expE11,
  ...expE12,
  ...expS1,
  ...expS2,
  ...expS3,
  ...expS4,
  ...expS5,
  ...expS6,
  ...expS7,
  ...expS8,
];

function seedFrom(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function nextRandom(state: { s: number }): number {
  state.s = (state.s + 0x6d2b79f5) >>> 0;
  let t = state.s;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

/** Deterministic Fisher–Yates option order for one question, driven by its id. */
function optionOrder(id: string, count: number): number[] {
  const state = { s: seedFrom(id) };
  const order = Array.from({ length: count }, (_, i) => i);
  for (let i = count - 1; i > 0; i--) {
    const j = Math.floor(nextRandom(state) * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

/**
 * Spreads correct answers across all option positions. The expansion questions were written
 * with the key often in the same place, so a fixed option shuffle (stable for each question id)
 * keeps the order balanced without changing any question's meaning.
 */
function shuffleQuestion(q: Question): Question {
  if (q.type === 'mcq') {
    const order = optionOrder(q.id, q.options.length);
    return { ...q, options: order.map((i) => q.options[i]), answer: order.indexOf(q.answer) };
  }
  if (q.type === 'multi') {
    const order = optionOrder(q.id, q.options.length);
    return {
      ...q,
      options: order.map((i) => q.options[i]),
      answers: q.answers.map((a) => order.indexOf(a)).sort((a, b) => a - b),
    };
  }
  return q;
}

function shuffleTopic(t: Topic): Topic {
  return {
    ...t,
    lessons: t.lessons.map((l) => ({
      ...l,
      pages: l.pages.map((p) => (p.questions ? { ...p, questions: p.questions.map(shuffleQuestion) } : p)),
    })),
    checkpoint: t.checkpoint
      ? { ...t.checkpoint, questions: t.checkpoint.questions.map(shuffleQuestion) }
      : t.checkpoint,
    booster: t.booster ? t.booster.map(shuffleQuestion) : t.booster,
  };
}

/**
 * Replaces mapped-only skeleton topics with their expanded, published versions and marks
 * every course that now has learnable lessons as published.
 */
export function applyExpansions(courses: Course[]): Course[] {
  const byCourse = new Map<string, Map<string, Topic>>();
  for (const e of EXPANSIONS) {
    let map = byCourse.get(e.courseId);
    if (!map) {
      map = new Map();
      byCourse.set(e.courseId, map);
    }
    map.set(e.topic.id, shuffleTopic(e.topic));
  }
  return courses.map((c) => {
    const map = byCourse.get(c.id);
    if (!map) return c;
    let changed = false;
    const topics = c.topics.map((t) => {
      const replacement = map.get(t.id);
      if (replacement) {
        changed = true;
        return replacement;
      }
      return t;
    });
    if (!changed) return c;
    const published = topics.some((t) => t.lessons.some((l) => l.status === 'published' || l.status === 'verified'));
    return { ...c, topics, status: published ? 'published' : c.status };
  });
}
