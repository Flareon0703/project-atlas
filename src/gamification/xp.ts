import { addDaysKey, dayKey } from '../lib/dates';
import { hashString } from '../lib/rng';
import type { ChallengeState, LearnerData } from '../state/types';

export const XP = {
  lesson: 20,
  lessonPerfectBonus: 10,
  checkpoint: 40,
  booster: 10,
  practice: 10,
  quiz: 10,
  diagnostic: 15,
  mock: 30,
  card: 1,
  challenge: 20,
} as const;

const LEVEL_TITLES = [
  'Curious Cub',
  'Explorer',
  'Question Finder',
  'Scholar',
  'Bright Spark',
  'Trailblazer',
  'Pathfinder',
  'Deep Thinker',
  'Atlas Guide',
  'Master Learner',
];

/** Total XP needed to reach a level. Level 1 = 0, level 2 = 100, level 3 = 300, level 4 = 600 … */
export function xpToReachLevel(level: number): number {
  if (level <= 1) return 0;
  return 50 * level * (level - 1);
}

export interface LevelInfo {
  level: number;
  title: string;
  xpInLevel: number;
  xpForNext: number;
  progress: number;
  nextLevelAt: number;
}

export function levelInfo(xp: number): LevelInfo {
  const safe = Math.max(0, Math.floor(xp));
  let level = 1;
  while (xpToReachLevel(level + 1) <= safe) level += 1;
  const floor = xpToReachLevel(level);
  const ceiling = xpToReachLevel(level + 1);
  const span = ceiling - floor;
  return {
    level,
    title: LEVEL_TITLES[Math.min(level - 1, LEVEL_TITLES.length - 1)],
    xpInLevel: safe - floor,
    xpForNext: ceiling - safe,
    progress: span > 0 ? (safe - floor) / span : 1,
    nextLevelAt: ceiling,
  };
}

export interface StreakInfo {
  current: number;
  best: number;
  lastDay?: string;
}

/**
 * Update the streak when the learner does something today.
 * Missing a day reduces the current streak to 1 on return; it is never a punishment and best is kept.
 */
export function nextStreak(streak: StreakInfo, today: string): StreakInfo {
  if (streak.lastDay === today) return streak;
  const yesterday = addDaysKey(today, -1);
  const current = streak.lastDay === yesterday ? streak.current + 1 : 1;
  return { current, best: Math.max(streak.best, current), lastDay: today };
}

/** The current streak as shown on the dashboard: 0 if the learner has not been active today or yesterday. */
export function displayStreak(streak: StreakInfo, today: string): number {
  if (!streak.lastDay) return 0;
  if (streak.lastDay === today || streak.lastDay === addDaysKey(today, -1)) return streak.current;
  return 0;
}

export interface DailyChallengeDef {
  id: string;
  day: string;
  type: 'questions' | 'lessons' | 'cards';
  target: number;
  title: string;
  xp: number;
}

const CHALLENGE_TEMPLATES: Omit<DailyChallengeDef, 'id' | 'day'>[] = [
  { type: 'questions', target: 5, title: 'Answer 5 practice questions', xp: 20 },
  { type: 'lessons', target: 1, title: 'Complete 1 lesson', xp: 20 },
  { type: 'cards', target: 5, title: 'Review 5 flashcards', xp: 20 },
  { type: 'questions', target: 8, title: 'Answer 8 practice questions', xp: 25 },
  { type: 'lessons', target: 2, title: 'Complete 2 lessons', xp: 30 },
];

/** Deterministic optional daily challenge (same all day, varies by date). */
export function getDailyChallenge(date: Date | string = new Date()): DailyChallengeDef {
  const day = typeof date === 'string' ? date : dayKey(date);
  const t = CHALLENGE_TEMPLATES[hashString(day) % CHALLENGE_TEMPLATES.length];
  return { ...t, id: `challenge:${day}`, day };
}

export function challengeStateFor(data: LearnerData, challenge: DailyChallengeDef): ChallengeState {
  return data.challenges[challenge.day] ?? { progress: 0, target: challenge.target, done: false, xpAwarded: false };
}

/** Add progress to today's challenge. Returns the new state (does not mutate). */
export function progressChallenge(state: ChallengeState, amount: number): ChallengeState {
  if (state.xpAwarded || amount <= 0) return state;
  const progress = Math.min(state.target, state.progress + amount);
  return { ...state, progress, done: progress >= state.target };
}

export function challengeEventAmount(type: DailyChallengeDef['type'], event: { questions?: number; lessons?: number; cards?: number }): number {
  if (type === 'questions') return event.questions ?? 0;
  if (type === 'lessons') return event.lessons ?? 0;
  return event.cards ?? 0;
}
