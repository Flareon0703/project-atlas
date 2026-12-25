import type { Course, Lesson, Question, Topic } from '../content/types';
import { getState, setState } from './store';
import { buildCardStates, scheduleCard, type CardGrade } from '../revision/srs';
import { ACHIEVEMENTS, newlyEarnedAchievements, type AchievementDef } from '../gamification/achievements';
import { challengeEventAmount, challengeStateFor, getDailyChallenge, levelInfo, nextStreak, progressChallenge, XP } from '../gamification/xp';
import { dayKey } from '../lib/dates';
import { findLesson, findTopic, setContentOverrides } from '../curriculum/catalog';
import type {
  AttemptKind,
  CourseProgress,
  LearnerData,
  LearnerProfile,
  MockResult,
  Settings,
  TopicProgress,
} from './types';

export interface ActionOutcome {
  xpGained: number;
  newAchievements: AchievementDef[];
  leveledUp: boolean;
  level: number;
  challengeCompleted: boolean;
}

interface FinaliseMeta {
  xp?: number;
  type: string;
  text: string;
  courseId?: string;
  topicId?: string;
  /** Whether this action counts as learning activity for the streak (default true when xp > 0). */
  countsAsActivity?: boolean;
  event?: { questions?: number; lessons?: number; cards?: number };
  now?: Date;
}

/** Applies XP, streak, activity, the optional daily challenge and achievement checks to a new data object. */
export function finalise(data: LearnerData, meta: FinaliseMeta): { data: LearnerData; outcome: ActionOutcome } {
  const now = meta.now ?? new Date();
  const today = dayKey(now);
  let next: LearnerData = { ...data };
  let xpGained = 0;
  let challengeCompleted = false;
  const prevLevel = levelInfo(next.xp).level;

  const isActivity = meta.countsAsActivity ?? (meta.xp ?? 0) > 0;
  if (isActivity) {
    next.streak = nextStreak(next.streak, today);
    if (!next.activeDays.includes(today)) next.activeDays = [...next.activeDays, today].slice(-400);
  }

  // Optional daily challenge progress
  if (meta.event) {
    const challenge = getDailyChallenge(today);
    const cur = challengeStateFor(next, challenge);
    const amount = challengeEventAmount(challenge.type, meta.event);
    if (amount > 0) {
      let updated = progressChallenge(cur, amount);
      if (updated.done && !updated.xpAwarded) {
        updated = { ...updated, xpAwarded: true };
        xpGained += challenge.xp;
        challengeCompleted = true;
      }
      next.challenges = { ...next.challenges, [today]: updated };
    }
  }

  if ((meta.xp ?? 0) > 0) {
    xpGained += meta.xp ?? 0;
  }
  if (xpGained > 0) next.xp = next.xp + xpGained;

  const entry = { at: now.toISOString(), type: meta.type, text: meta.text, xp: xpGained || undefined, courseId: meta.courseId, topicId: meta.topicId };
  next.activity = [entry, ...next.activity].slice(0, 60);

  // Achievements (evaluated on the updated record)
  const earned = newlyEarnedAchievements(next);
  if (earned.length > 0) {
    const achievements = { ...next.achievements };
    for (const a of earned) achievements[a.id] = now.toISOString();
    next.achievements = achievements;
  }

  const level = levelInfo(next.xp).level;
  return { data: next, outcome: { xpGained, newAchievements: earned, leveledUp: level > prevLevel, level, challengeCompleted } };
}

function ensureCourse(data: LearnerData, courseId: string, nowIso: string): CourseProgress {
  return data.courses[courseId] ?? { topics: {}, startedAt: nowIso };
}

function ensureTopic(cp: CourseProgress, topicId: string): TopicProgress {
  return cp.topics[topicId] ?? { lessons: {} };
}

export function updateProfile(patch: Partial<LearnerProfile>): void {
  setState((d) => (d.profile ? { ...d, profile: { ...d.profile, ...patch } } : d));
}

export function updateSettings(patch: Partial<Settings>): void {
  setState((d) => ({ ...d, settings: { ...d.settings, ...patch } }));
}

/** Save the learner's current page inside a lesson without awarding XP. */
export function saveLessonPage(courseId: string, topicId: string, lessonId: string, pageIndex: number): void {
  setState((d) => {
    const nowIso = new Date().toISOString();
    const cp = ensureCourse(d, courseId, nowIso);
    const tp = ensureTopic(cp, topicId);
    const existing = tp.lessons[lessonId];
    const lessonProgress = existing
      ? { ...existing, pageIndex, updatedAt: nowIso }
      : { status: 'in-progress' as const, pageIndex, attempts: 0, updatedAt: nowIso };
    return {
      ...d,
      courses: {
        ...d.courses,
        [courseId]: {
          ...cp,
          lastLesson: { topicId, lessonId, at: nowIso },
          topics: { ...cp.topics, [topicId]: { ...tp, lessons: { ...tp.lessons, [lessonId]: lessonProgress } } },
        },
      },
    };
  });
}

export interface LessonCompletionInput {
  courseId: string;
  topicId: string;
  lesson: Lesson;
  topic: Topic;
  course: Course;
  scoreRatio: number;
  now?: Date;
}

/** Mark a lesson complete. Awards XP once, creates flashcards for later revision, records activity. */
export function finishLesson(input: LessonCompletionInput): ActionOutcome {
  const now = input.now ?? new Date();
  const nowIso = now.toISOString();
  const { courseId, topicId, lesson, scoreRatio } = input;
  let outcome: ActionOutcome = { xpGained: 0, newAchievements: [], leveledUp: false, level: 1, challengeCompleted: false };

  setState((d) => {
    const cp = ensureCourse(d, courseId, nowIso);
    const tp = ensureTopic(cp, topicId);
    const existing = tp.lessons[lesson.id];
    const alreadyCompleted = existing?.status === 'completed';
    const lessonProgress = {
      status: 'completed' as const,
      pageIndex: 0,
      attempts: (existing?.attempts ?? 0) + 1,
      bestScore: Math.max(existing?.bestScore ?? 0, scoreRatio),
      completedAt: existing?.completedAt ?? nowIso,
      updatedAt: nowIso,
    };
    const cards = { ...d.cards };
    for (const card of buildCardStates(courseId, topicId, lesson, now)) {
      if (!cards[card.id]) cards[card.id] = card;
    }
    const base: LearnerData = {
      ...d,
      cards,
      courses: {
        ...d.courses,
        [courseId]: {
          ...cp,
          lastLesson: { topicId, lessonId: lesson.id, at: nowIso },
          topics: { ...cp.topics, [topicId]: { ...tp, lessons: { ...tp.lessons, [lesson.id]: lessonProgress } } },
        },
      },
    };
    const perfect = scoreRatio >= 0.999;
    const xp = alreadyCompleted ? 0 : XP.lesson + (perfect ? XP.lessonPerfectBonus : 0);
    const text = alreadyCompleted ? `Revisited lesson: ${lesson.title}` : `Completed lesson: ${lesson.title}`;
    const fin = finalise(base, {
      xp,
      type: alreadyCompleted ? 'revisit' : 'lesson',
      text,
      courseId,
      topicId,
      event: { lessons: alreadyCompleted ? 0 : 1, questions: 0 },
      countsAsActivity: true,
      now,
    });
    outcome = fin.outcome;
    return fin.data;
  });
  return outcome;
}

/** Save the result of one question into the learner's per-question history. */
export function recordQuestionOutcomes(
  items: { question: Question; correct: boolean }[],
  ctx: { courseId: string; topicId: string; lessonId?: string },
  now: Date = new Date(),
): void {
  if (items.length === 0) return;
  const nowIso = now.toISOString();
  setState((d) => {
    const questionStats = { ...d.questionStats };
    for (const { question, correct } of items) {
      const prev = questionStats[question.id];
      questionStats[question.id] = {
        questionId: question.id,
        prompt: question.prompt,
        seen: (prev?.seen ?? 0) + 1,
        correct: (prev?.correct ?? 0) + (correct ? 1 : 0),
        lastCorrect: correct,
        lastSeenAt: nowIso,
        courseId: ctx.courseId,
        topicId: ctx.topicId,
        lessonId: ctx.lessonId ?? prev?.lessonId,
      };
    }
    return { ...d, questionStats };
  });
}

export interface QuizScoreInput {
  awarded: number;
  max: number;
  percent: number;
  correctCount: number;
  total: number;
  minutes?: number;
  missedQuestionIds?: string[];
}

/** Finish a quick quiz, topic practice, diagnostic or mock: records attempt, XP and activity. */
export function finishQuiz(
  kind: AttemptKind,
  ctx: { courseId: string; topicId?: string; lessonId?: string; title?: string },
  score: QuizScoreInput,
  now: Date = new Date(),
): ActionOutcome {
  let outcome: ActionOutcome = { xpGained: 0, newAchievements: [], leveledUp: false, level: 1, challengeCompleted: false };
  setState((d) => {
    const attempt = {
      at: now.toISOString(),
      kind,
      courseId: ctx.courseId,
      topicId: ctx.topicId,
      lessonId: ctx.lessonId,
      percent: score.percent,
      correct: score.correctCount,
      total: score.total,
      minutes: score.minutes,
    };
    const xp = kind === 'mock' ? XP.mock : kind === 'diagnostic' ? XP.diagnostic : kind === 'quiz' ? XP.practice : XP.quiz;
    const label = ctx.title ?? (kind === 'mock' ? 'Mock paper' : kind === 'diagnostic' ? 'Diagnostic check' : kind === 'quiz' ? 'Topic practice' : 'Quick quiz');
    const base: LearnerData = {
      ...d,
      attempts: [...d.attempts, attempt].slice(-500),
      mocks:
        kind === 'mock'
          ? [...d.mocks, { id: `mock-${now.getTime()}`, at: attempt.at, title: label, courseId: ctx.courseId, percent: score.percent, correct: score.correctCount, total: score.total, minutes: Math.round(score.minutes ?? 0) } as MockResult].slice(-100)
          : d.mocks,
    };
    const fin = finalise(base, {
      xp,
      type: kind,
      text: `${label}: ${score.percent}% (${score.correctCount}/${score.total})`,
      courseId: ctx.courseId,
      topicId: ctx.topicId,
      event: { questions: score.total },
      countsAsActivity: true,
      now,
    });
    outcome = fin.outcome;
    return fin.data;
  });
  return outcome;
}

/** Record a passed or failed topic checkpoint. Passing awards XP and unlocks the next topic in the path. */
export function finishCheckpoint(
  courseId: string,
  topic: Topic,
  score: { percent: number; missedQuestionIds: string[] },
  now: Date = new Date(),
): { outcome: ActionOutcome; passed: boolean; firstPass: boolean } {
  let outcome: ActionOutcome = { xpGained: 0, newAchievements: [], leveledUp: false, level: 1, challengeCompleted: false };
  let passed = false;
  let firstPass = false;
  const passMark = topic.checkpoint?.passMark ?? 80;
  const nowIso = now.toISOString();
  setState((d) => {
    const cp = ensureCourse(d, courseId, nowIso);
    const tp = ensureTopic(cp, topic.id);
    const prev = tp.checkpoint;
    passed = score.percent >= passMark;
    firstPass = passed && !prev?.passed;
    const checkpoint = {
      bestPercent: Math.max(prev?.bestPercent ?? 0, score.percent),
      lastPercent: score.percent,
      passed: Boolean(prev?.passed || passed),
      attempts: (prev?.attempts ?? 0) + 1,
      lastAt: nowIso,
      missedQuestionIds: score.missedQuestionIds,
    };
    const base: LearnerData = {
      ...d,
      attempts: [...d.attempts, { at: nowIso, kind: 'checkpoint' as const, courseId, topicId: topic.id, percent: score.percent, correct: 0, total: 0 }].slice(-500),
      courses: { ...d.courses, [courseId]: { ...cp, topics: { ...cp.topics, [topic.id]: { ...tp, checkpoint } } } },
    };
    const fin = finalise(base, {
      xp: firstPass ? XP.checkpoint : 0,
      type: 'checkpoint',
      text: passed ? `Passed checkpoint: ${topic.title} (${score.percent}%)` : `Checkpoint attempt: ${topic.title} (${score.percent}%)`,
      courseId,
      topicId: topic.id,
      event: { questions: 10 },
      countsAsActivity: true,
      now,
    });
    outcome = fin.outcome;
    return fin.data;
  });
  return { outcome, passed, firstPass };
}

export function finishBooster(courseId: string, topicId: string, score: { percent: number; total: number }, now: Date = new Date()): ActionOutcome {
  let outcome: ActionOutcome = { xpGained: 0, newAchievements: [], leveledUp: false, level: 1, challengeCompleted: false };
  const nowIso = now.toISOString();
  setState((d) => {
    const cp = ensureCourse(d, courseId, nowIso);
    const tp = ensureTopic(cp, topicId);
    const base: LearnerData = {
      ...d,
      courses: { ...d.courses, [courseId]: { ...cp, topics: { ...cp.topics, [topicId]: { ...tp, boosterCompleted: true } } } },
    };
    const fin = finalise(base, {
      xp: XP.booster,
      type: 'booster',
      text: `Booster practice: ${score.percent}%`,
      courseId,
      topicId,
      event: { questions: score.total },
      countsAsActivity: true,
      now,
    });
    outcome = fin.outcome;
    return fin.data;
  });
  return outcome;
}

export function gradeCard(cardId: string, grade: CardGrade, now: Date = new Date()): void {
  setState((d) => {
    const card = d.cards[cardId];
    if (!card) return d;
    return { ...d, cards: { ...d.cards, [cardId]: scheduleCard(card, grade, now) } };
  });
}

export function finishRevisionSession(summary: { cards: number; correct: number }, now: Date = new Date()): ActionOutcome {
  if (summary.cards <= 0) return { xpGained: 0, newAchievements: [], leveledUp: false, level: levelInfo(getState().xp).level, challengeCompleted: false };
  let outcome: ActionOutcome = { xpGained: 0, newAchievements: [], leveledUp: false, level: 1, challengeCompleted: false };
  setState((d) => {
    const base: LearnerData = {
      ...d,
      revisionSessions: [...d.revisionSessions, { at: now.toISOString(), cards: summary.cards, correct: summary.correct, total: summary.cards }].slice(-300),
    };
    const fin = finalise(base, {
      xp: Math.min(summary.cards, 20) * XP.card,
      type: 'revision',
      text: `Revised ${summary.cards} flashcard${summary.cards === 1 ? '' : 's'} (${summary.correct} remembered)`,
      event: { cards: summary.cards },
      countsAsActivity: true,
      now,
    });
    outcome = fin.outcome;
    return fin.data;
  });
  return outcome;
}

export function addNote(title: string, body: string, courseId?: string): string {
  const id = `note-${Date.now().toString(36)}`;
  setState((d) => ({
    ...d,
    notes: [{ id, title: title.trim() || 'Untitled note', body, courseId, updatedAt: new Date().toISOString() }, ...d.notes].slice(0, 200),
  }));
  return id;
}

export function updateNote(id: string, patch: { title?: string; body?: string }): void {
  setState((d) => ({
    ...d,
    notes: d.notes.map((n) => (n.id === id ? { ...n, ...patch, updatedAt: new Date().toISOString() } : n)),
  }));
}

export function deleteNote(id: string): void {
  setState((d) => ({ ...d, notes: d.notes.filter((n) => n.id !== id) }));
}

export function setContentOverride(key: string, value: LearnerData['contentOverrides'][string]): void {
  setState((d) => {
    const contentOverrides = { ...d.contentOverrides, [key]: { ...(d.contentOverrides[key] ?? {}), ...value } };
    setContentOverrides(contentOverrides);
    return { ...d, contentOverrides };
  });
}

export function removeContentOverride(key: string): void {
  setState((d) => {
    const contentOverrides = { ...d.contentOverrides };
    delete contentOverrides[key];
    setContentOverrides(contentOverrides);
    return { ...d, contentOverrides };
  });
}

/** Replace the current learner record with imported data (caller must validate first). */
export function importLearnerData(data: LearnerData): void {
  setState(() => {
    const next: LearnerData = { ...data, settings: { ...data.settings } };
    setContentOverrides(next.contentOverrides);
    return next;
  });
}

/** Reset progress and profile (keeps accessibility/voice settings and local editor passphrase). */
export function resetLearnerData(): void {
  setState((d) => {
    const fresh: LearnerData = {
      schemaVersion: 1,
      profile: null,
      settings: { ...d.settings, ai: { ...d.settings.ai } },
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
      contentOverrides: d.contentOverrides,
    };
    setContentOverrides(fresh.contentOverrides);
    return fresh;
  });
}

/** Export every achievement definition alongside earned dates for the Achievements page. */
export function achievementList(data: LearnerData): { def: AchievementDef; earnedAt?: string }[] {
  return ACHIEVEMENTS.map((def) => ({ def, earnedAt: data.achievements[def.id] }));
}

export function completeOnboarding(profile: LearnerProfile): void {
  setState((d) => ({ ...d, profile }));
}

/** Look up the title of a topic in a course (used in activity text). */
export function topicLabel(courseId: string, topicId: string): string {
  return findTopic(courseId, topicId)?.topic.title ?? 'Topic';
}

export function lessonLabel(courseId: string, topicId: string, lessonId: string): string {
  return findLesson(courseId, lessonId, topicId)?.lesson.title ?? 'Lesson';
}
