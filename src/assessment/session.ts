import type { Course, Question, Topic } from '../content/types';
import type { QuestionStat } from '../state/types';
import { getPathTopics, isLessonLearnable } from '../curriculum/catalog';
import { sample, shuffle } from '../lib/rng';

/** All original questions attached to a topic (lessons, checkpoint and booster), de-duplicated. */
export function collectTopicQuestions(topic: Topic, opts: { includeBooster?: boolean; includeCheckpoint?: boolean } = {}): Question[] {
  const includeBooster = opts.includeBooster ?? true;
  const includeCheckpoint = opts.includeCheckpoint ?? true;
  const seen = new Set<string>();
  const out: Question[] = [];
  const add = (q: Question) => {
    if (seen.has(q.id)) return;
    seen.add(q.id);
    out.push(q);
  };
  for (const lesson of topic.lessons) {
    if (!isLessonLearnable(lesson)) continue;
    for (const page of lesson.pages) {
      for (const q of page.questions ?? []) add(q);
    }
  }
  if (includeCheckpoint) for (const q of topic.checkpoint?.questions ?? []) add(q);
  if (includeBooster) for (const q of topic.booster ?? []) add(q);
  return out;
}

export function selectBooster(topic: Topic, missedIds: string[] = [], rng: () => number = Math.random): Question[] {
  const booster = topic.booster ?? [];
  if (booster.length > 0) {
    const missed = booster.filter((q) => missedIds.includes(q.id));
    const rest = booster.filter((q) => !missedIds.includes(q.id));
    return [...missed, ...shuffle(rest, rng)].slice(0, 5);
  }
  // Fall back to simpler checkpoint questions when a topic has no booster set yet.
  const missed = (topic.checkpoint?.questions ?? []).filter((q) => missedIds.includes(q.id));
  return missed.slice(0, 5);
}

function roundRobin(topics: Topic[], count: number, perTopicCap: number, rng: () => number): Question[] {
  const pools = topics.map((t) => shuffle(collectTopicQuestions(t), rng)).filter((p) => p.length > 0);
  const out: Question[] = [];
  const used = new Map<Topic, number>();
  let progress = true;
  while (out.length < count && progress) {
    progress = false;
    for (let i = 0; i < pools.length && out.length < count; i += 1) {
      const pool = pools[i];
      const taken = used.get(topics[i]) ?? 0;
      if (pool.length === 0 || taken >= perTopicCap) continue;
      out.push(pool.shift() as Question);
      used.set(topics[i], taken + 1);
      progress = true;
    }
  }
  return out;
}

/** Quick quiz across the learner's active courses, mixing topics. */
export function buildQuickQuiz(courses: Course[], count = 8, rng: () => number = Math.random): Question[] {
  const topics: Topic[] = [];
  for (const c of courses) topics.push(...getPathTopics(c));
  return roundRobin(shuffle(topics, rng), count, 2, rng);
}

/** Practice on one topic: all question types from the topic, up to `count`. */
export function buildTopicPractice(topic: Topic, count = 10, rng: () => number = Math.random): Question[] {
  return sample(collectTopicQuestions(topic), count, rng);
}

/** Diagnostic: one auto-markable question from each learnable topic to spot gaps. */
export function buildDiagnostic(course: Course, rng: () => number = Math.random, limit = 12): Question[] {
  const questions: Question[] = [];
  for (const topic of getPathTopics(course)) {
    const pool = collectTopicQuestions(topic, { includeBooster: false });
    const simple = pool.filter((q) => ['mcq', 'truefalse', 'fill', 'numeric', 'multi'].includes(q.type));
    const pickFrom = simple.length > 0 ? simple : pool;
    const chosen = sample(pickFrom, 1, rng)[0];
    if (chosen) questions.push(chosen);
    if (questions.length >= limit) break;
  }
  return questions;
}

/** Mock paper across a course, balanced across topics. */
export function buildMockExam(course: Course, opts: { count?: number; minutes?: number; specId?: string } = {}, rng: () => number = Math.random): { questions: Question[]; minutes: number; title: string } {
  const count = opts.count ?? 20;
  const topics = getPathTopics(course, opts.specId);
  const questions = roundRobin(topics, count, 3, rng);
  return {
    questions,
    minutes: opts.minutes ?? Math.max(10, Math.round(questions.length * 1.5)),
    title: `${course.title} — mock paper`,
  };
}

/**
 * Pick questions the learner previously got wrong, for targeted revision.
 * Only returns questions that still exist in the catalogue.
 */
export function weakQuestions(stats: Record<string, QuestionStat>, pool: Question[], limit = 8): Question[] {
  const byId = new Map(pool.map((q) => [q.id, q]));
  return Object.values(stats)
    .filter((s) => !s.lastCorrect && byId.has(s.questionId))
    .sort((a, b) => b.seen - a.seen || (a.correct / Math.max(1, a.seen)) - (b.correct / Math.max(1, b.seen)))
    .slice(0, limit)
    .map((s) => byId.get(s.questionId) as Question);
}

export function buildRevisionQuiz(courses: Course[], stats: Record<string, QuestionStat>, count = 8, rng: () => number = Math.random): Question[] {
  const pool = courses.flatMap((c) => getPathTopics(c).flatMap((t) => collectTopicQuestions(t)));
  const weak = weakQuestions(stats, pool, count);
  const weakIds = new Set(weak.map((q) => q.id));
  const rest = pool.filter((q) => !weakIds.has(q.id));
  return [...weak, ...sample(rest, Math.max(0, count - weak.length), rng)].slice(0, count);
}
