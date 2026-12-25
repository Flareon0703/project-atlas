import { describe, it, expect } from 'vitest';
import { xpToReachLevel, levelInfo, nextStreak, displayStreak, getDailyChallenge, challengeStateFor, progressChallenge, XP } from './xp';
import { emptyData } from '../state/types';

describe('levels and XP', () => {
  it('uses a quadratic level curve', () => {
    expect(xpToReachLevel(1)).toBe(0);
    expect(xpToReachLevel(2)).toBe(100);
    expect(xpToReachLevel(3)).toBe(300);
    expect(xpToReachLevel(4)).toBe(600);
    expect(xpToReachLevel(0)).toBe(0);
  });

  it('reports level 1 at zero XP', () => {
    const l = levelInfo(0);
    expect(l.level).toBe(1);
    expect(l.title).toBe('Curious Cub');
    expect(l.xpForNext).toBe(100);
    expect(l.progress).toBe(0);
  });

  it('reports exact level boundaries correctly', () => {
    const l2 = levelInfo(100);
    expect(l2.level).toBe(2);
    expect(l2.title).toBe('Explorer');
    expect(l2.xpInLevel).toBe(0);
    expect(l2.xpForNext).toBe(200);
    expect(l2.progress).toBe(0);

    const mid = levelInfo(200);
    expect(mid.level).toBe(2);
    expect(mid.xpInLevel).toBe(100);
    expect(mid.xpForNext).toBe(100);
    expect(mid.progress).toBeCloseTo(0.5);

    expect(levelInfo(300).level).toBe(3);
    expect(levelInfo(-50).level).toBe(1);
  });

  it('keeps giving level titles beyond the named list', () => {
    const l = levelInfo(100000);
    expect(l.level).toBeGreaterThan(10);
    expect(l.title).toBe('Master Learner');
    expect(l.progress).toBeGreaterThanOrEqual(0);
    expect(l.progress).toBeLessThanOrEqual(1);
  });

  it('has positive XP rewards', () => {
    for (const v of Object.values(XP)) expect(v).toBeGreaterThan(0);
  });
});

describe('streaks', () => {
  it('starts at 1 on the first active day', () => {
    expect(nextStreak({ current: 0, best: 0 }, '2026-12-25')).toEqual({ current: 1, best: 1, lastDay: '2026-12-25' });
  });
  it('does not change within the same day', () => {
    const s = { current: 3, best: 5, lastDay: '2026-12-25' };
    expect(nextStreak(s, '2026-12-25')).toEqual(s);
  });
  it('increases by 1 on consecutive days and tracks best', () => {
    expect(nextStreak({ current: 3, best: 5, lastDay: '2026-12-24' }, '2026-12-25')).toEqual({ current: 4, best: 5, lastDay: '2026-12-25' });
    expect(nextStreak({ current: 5, best: 5, lastDay: '2026-12-24' }, '2026-12-25')).toEqual({ current: 6, best: 6, lastDay: '2026-12-25' });
  });
  it('restarts at 1 after a missed day but keeps the best', () => {
    expect(nextStreak({ current: 9, best: 12, lastDay: '2026-12-20' }, '2026-12-25')).toEqual({ current: 1, best: 12, lastDay: '2026-12-25' });
  });
  it('handles month and year boundaries', () => {
    expect(nextStreak({ current: 2, best: 2, lastDay: '2026-12-31' }, '2027-01-01').current).toBe(3);
    expect(nextStreak({ current: 2, best: 2, lastDay: '2026-02-28' }, '2026-03-01').current).toBe(3);
  });
  it('shows the streak only when active today or yesterday', () => {
    expect(displayStreak({ current: 4, best: 4, lastDay: '2026-12-25' }, '2026-12-25')).toBe(4);
    expect(displayStreak({ current: 4, best: 4, lastDay: '2026-12-24' }, '2026-12-25')).toBe(4);
    expect(displayStreak({ current: 4, best: 4, lastDay: '2026-12-23' }, '2026-12-25')).toBe(0);
    expect(displayStreak({ current: 0, best: 3 }, '2026-12-25')).toBe(0);
  });
});

describe('daily challenges', () => {
  it('is deterministic for a day and changes id by date', () => {
    const a = getDailyChallenge('2026-12-25');
    const b = getDailyChallenge('2026-12-25');
    expect(a).toEqual(b);
    expect(a.id).toBe('challenge:2026-12-25');
    expect(a.day).toBe('2026-12-25');
    expect(a.target).toBeGreaterThan(0);
    expect(a.xp).toBeGreaterThan(0);
    expect(getDailyChallenge('2026-12-26').day).toBe('2026-12-26');
  });

  it('returns a fresh state when none is saved', () => {
    const ch = getDailyChallenge('2026-12-25');
    expect(challengeStateFor(emptyData(), ch)).toEqual({ progress: 0, target: ch.target, done: false, xpAwarded: false });
  });

  it('caps progress at the target and marks the challenge done', () => {
    const state = { progress: 3, target: 5, done: false, xpAwarded: false };
    const p = progressChallenge(state, 4);
    expect(p.progress).toBe(5);
    expect(p.done).toBe(true);
    expect(state.progress).toBe(3); // does not mutate
    expect(progressChallenge(p, 2).progress).toBe(5);
  });

  it('ignores zero amounts and already-awarded challenges', () => {
    const state = { progress: 1, target: 5, done: false, xpAwarded: false };
    expect(progressChallenge(state, 0)).toBe(state);
    const awarded = { progress: 5, target: 5, done: true, xpAwarded: true };
    expect(progressChallenge(awarded, 3)).toBe(awarded);
  });
});
