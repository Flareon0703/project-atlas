import type { LearnerData } from '../state/types';
import { getCourse } from '../curriculum/catalog';
import { levelInfo } from './xp';

export type AchievementTier = 'bronze' | 'silver' | 'gold';
export type AchievementFamily = 'learning' | 'streak' | 'revision' | 'mastery' | 'xp';

export interface AchievementDef {
  id: string;
  title: string;
  description: string;
  tier: AchievementTier;
  family: AchievementFamily;
  /** Short glyph drawn inside the SVG badge (letters or digits, no emoji). */
  glyph: string;
  target: number;
  value: (d: LearnerData) => number;
}

function completedLessons(d: LearnerData): number {
  let n = 0;
  for (const cp of Object.values(d.courses)) {
    for (const tp of Object.values(cp.topics)) {
      for (const lp of Object.values(tp.lessons)) if (lp.status === 'completed') n += 1;
    }
  }
  return n;
}

function passedCheckpoints(d: LearnerData): number {
  let n = 0;
  for (const cp of Object.values(d.courses)) {
    for (const tp of Object.values(cp.topics)) if (tp.checkpoint?.passed) n += 1;
  }
  return n;
}

function boostersCompleted(d: LearnerData): number {
  let n = 0;
  for (const cp of Object.values(d.courses)) {
    for (const tp of Object.values(cp.topics)) if (tp.boosterCompleted) n += 1;
  }
  return n;
}

function cardsReviewed(d: LearnerData): number {
  return d.revisionSessions.reduce((s, r) => s + r.cards, 0);
}

function activeSubjects(d: LearnerData): number {
  const subjects = new Set<string>();
  for (const [courseId, cp] of Object.entries(d.courses)) {
    const hasWork = Object.values(cp.topics).some(
      (tp) => Object.values(tp.lessons).some((l) => l.status === 'completed') || Boolean(tp.checkpoint),
    );
    if (!hasWork) continue;
    const c = getCourse(courseId);
    if (c) subjects.add(c.subjectId);
  }
  return subjects.size;
}

export const ACHIEVEMENTS: AchievementDef[] = [
  { id: 'first-lesson', title: 'First Steps', description: 'Complete your first Atlas lesson.', tier: 'bronze', family: 'learning', glyph: '1', target: 1, value: completedLessons },
  { id: 'lessons-10', title: 'Ten Lessons Strong', description: 'Complete 10 lessons.', tier: 'silver', family: 'learning', glyph: '10', target: 10, value: completedLessons },
  { id: 'lessons-50', title: 'Fifty Lessons', description: 'Complete 50 lessons.', tier: 'gold', family: 'learning', glyph: '50', target: 50, value: completedLessons },
  { id: 'first-checkpoint', title: 'Checkpoint Champion', description: 'Pass your first topic checkpoint.', tier: 'bronze', family: 'mastery', glyph: 'CP', target: 1, value: passedCheckpoints },
  { id: 'checkpoints-5', title: 'Five Topics Mastered', description: 'Pass 5 topic checkpoints.', tier: 'silver', family: 'mastery', glyph: '5', target: 5, value: passedCheckpoints },
  { id: 'checkpoints-15', title: 'Fifteen Topics Mastered', description: 'Pass 15 topic checkpoints.', tier: 'gold', family: 'mastery', glyph: '15', target: 15, value: passedCheckpoints },
  { id: 'bounce-back', title: 'Bounce Back', description: 'Complete a booster practice set after a checkpoint.', tier: 'bronze', family: 'mastery', glyph: 'BB', target: 1, value: boostersCompleted },
  { id: 'streak-3', title: 'Three-Day Streak', description: 'Learn on 3 days in a row.', tier: 'bronze', family: 'streak', glyph: '3', target: 3, value: (d) => d.streak.best },
  { id: 'streak-7', title: 'Week of Learning', description: 'Learn on 7 days in a row.', tier: 'silver', family: 'streak', glyph: '7', target: 7, value: (d) => d.streak.best },
  { id: 'streak-30', title: 'Month of Learning', description: 'Learn on 30 days in a row.', tier: 'gold', family: 'streak', glyph: '30', target: 30, value: (d) => d.streak.best },
  { id: 'xp-250', title: 'Rising Star', description: 'Earn 250 XP.', tier: 'bronze', family: 'xp', glyph: 'XP', target: 250, value: (d) => d.xp },
  { id: 'xp-1000', title: 'Knowledge Explorer', description: 'Earn 1,000 XP.', tier: 'silver', family: 'xp', glyph: '1K', target: 1000, value: (d) => d.xp },
  { id: 'xp-3000', title: 'Atlas Trailblazer', description: 'Earn 3,000 XP.', tier: 'gold', family: 'xp', glyph: '3K', target: 3000, value: (d) => d.xp },
  { id: 'level-5', title: 'Level 5 Learner', description: 'Reach level 5.', tier: 'silver', family: 'xp', glyph: 'L5', target: 5, value: (d) => levelInfo(d.xp).level },
  { id: 'cards-25', title: 'Recall Rookie', description: 'Review 25 flashcards.', tier: 'bronze', family: 'revision', glyph: '25', target: 25, value: cardsReviewed },
  { id: 'cards-100', title: 'Recall Pro', description: 'Review 100 flashcards.', tier: 'silver', family: 'revision', glyph: '100', target: 100, value: cardsReviewed },
  { id: 'revision-5', title: 'Regular Reviser', description: 'Finish 5 revision sessions with Quill.', tier: 'bronze', family: 'revision', glyph: 'R5', target: 5, value: (d) => d.revisionSessions.length },
  { id: 'perfect-quiz', title: 'Perfect Paper', description: 'Score 100% on a quiz or checkpoint.', tier: 'silver', family: 'mastery', glyph: '100', target: 1, value: (d) => d.attempts.filter((a) => ['quiz', 'checkpoint', 'quick-quiz', 'diagnostic'].includes(a.kind) && a.percent >= 100).length },
  { id: 'mock-1', title: 'Mock Ready', description: 'Complete a mock exam paper.', tier: 'bronze', family: 'mastery', glyph: 'M1', target: 1, value: (d) => d.mocks.length },
  { id: 'mock-3', title: 'Exam Athlete', description: 'Complete 3 mock exam papers.', tier: 'silver', family: 'mastery', glyph: 'M3', target: 3, value: (d) => d.mocks.length },
  { id: 'two-subjects', title: 'Two-Subject Scholar', description: 'Make progress in two different subjects.', tier: 'bronze', family: 'learning', glyph: '2', target: 2, value: activeSubjects },
  { id: 'four-subjects', title: 'Broad Horizons', description: 'Make progress in four different subjects.', tier: 'silver', family: 'learning', glyph: '4', target: 4, value: activeSubjects },
  { id: 'daily-challenge', title: 'Daily Challenger', description: 'Complete an optional daily challenge.', tier: 'bronze', family: 'learning', glyph: 'DC', target: 1, value: (d) => Object.values(d.challenges).filter((c) => c.xpAwarded).length },
  { id: 'note-taker', title: 'Note Taker', description: 'Write a study note.', tier: 'bronze', family: 'learning', glyph: 'N', target: 1, value: (d) => d.notes.length },
];

export const ACHIEVEMENT_MAP: Record<string, AchievementDef> = Object.fromEntries(ACHIEVEMENTS.map((a) => [a.id, a]));

export function achievementProgress(def: AchievementDef, d: LearnerData): { current: number; target: number; earned: boolean; percent: number } {
  const current = Math.max(0, Math.min(def.target, def.value(d)));
  return { current, target: def.target, earned: Boolean(d.achievements[def.id]), percent: Math.min(1, current / def.target) };
}

/** Achievements whose conditions are now met but which are not yet in the learner's record. */
export function newlyEarnedAchievements(d: LearnerData): AchievementDef[] {
  return ACHIEVEMENTS.filter((a) => !d.achievements[a.id] && a.value(d) >= a.target);
}

export function countEarned(d: LearnerData): number {
  return ACHIEVEMENTS.filter((a) => d.achievements[a.id]).length;
}
