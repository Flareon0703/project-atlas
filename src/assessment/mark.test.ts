import { describe, it, expect } from 'vitest';
import { markQuestion, scoreResponses, parseNumeric, marksForQuestion, emptyResponse, isAnswered } from './mark';
import { lessonScoreRatio } from './lessonScore';
import type { ExtendedQuestion, FillQuestion, MatchQuestion, McqQuestion, MultiQuestion, NumericQuestion, OrderQuestion, WrittenQuestion } from '../content/types';

const base = { explanation: 'Because that is the rule.' };

const mcq: McqQuestion = { ...base, id: 'q-mcq', type: 'mcq', prompt: '2 + 2?', options: ['3', '4', '5'], answer: 1 };
const multi: MultiQuestion = { ...base, id: 'q-multi', type: 'multi', prompt: 'Primes?', options: ['2', '4', '5'], answers: [0, 2] };
const tf = { ...base, id: 'q-tf', type: 'truefalse' as const, prompt: 'The sky is green.', answer: false };
const match: MatchQuestion = { ...base, id: 'q-match', type: 'match', prompt: 'Match', left: ['2+2', '3+3'], right: ['6', '4'], pairs: [1, 0] };
const order: OrderQuestion = { ...base, id: 'q-order', type: 'order', prompt: 'Order', items: ['start', 'middle', 'end'], correctOrder: [0, 1, 2] };
const fill: FillQuestion = { ...base, id: 'q-fill', type: 'fill', prompt: 'Complete', template: 'The [[1]] shines and [[2]] plants grow.', blanks: [{ answers: ['sun'] }, { answers: ['4'], numeric: true }] };
const numeric: NumericQuestion = { ...base, id: 'q-num', type: 'numeric', prompt: 'Half of 100?', answer: 50, tolerance: 0.5, unit: '%' };
const written: WrittenQuestion = {
  ...base,
  id: 'q-written',
  type: 'written',
  prompt: 'Explain photosynthesis.',
  marks: 3,
  requiredCount: 2,
  markScheme: [
    { text: 'Plants absorb light energy', accepted: ['absorb light', 'light energy'] },
    { text: 'Carbon dioxide and water are used', accepted: ['carbon dioxide', 'water'] },
    { text: 'Glucose and oxygen are produced', accepted: ['glucose', 'oxygen'] },
  ],
  modelAnswer: 'Plants absorb light energy. They use carbon dioxide and water to produce glucose and oxygen.',
};
const extended: ExtendedQuestion = {
  ...base,
  id: 'q-ext',
  type: 'extended',
  prompt: 'Discuss inquiry.',
  marks: 6,
  guidance: 'Use both sides.',
  bands: [
    { level: 'Level 1', marks: 2, descriptor: 'Basic', signals: ['because'] },
    { level: 'Level 2', marks: 4, descriptor: 'Clear', signals: ['however', 'therefore'] },
    { level: 'Level 3', marks: 6, descriptor: 'Full', signals: ['on the other hand', 'evaluation'] },
  ],
  modelAnswer: 'A full model answer that uses both sides and reaches an evaluation.',
};

describe('parseNumeric', () => {
  it('accepts numbers, fractions, units, percentages and currency', () => {
    expect(parseNumeric('42')).toBe(42);
    expect(parseNumeric('3/4')).toBe(0.75);
    expect(parseNumeric('12 cm')).toBe(12);
    expect(parseNumeric('50%')).toBe(50);
    expect(parseNumeric('£1,200')).toBe(1200);
    expect(parseNumeric('−7')).toBe(-7);
  });
  it('rejects empty or non-numeric input', () => {
    expect(parseNumeric('')).toBeNull();
    expect(parseNumeric('hello')).toBeNull();
    expect(parseNumeric('3/0')).toBeNull();
  });
});

describe('markQuestion', () => {
  it('marks multiple choice', () => {
    expect(markQuestion(mcq, { type: 'mcq', index: 1 }).correct).toBe(true);
    const wrong = markQuestion(mcq, { type: 'mcq', index: 0 });
    expect(wrong.correct).toBe(false);
    expect(wrong.awarded).toBe(0);
    expect(wrong.feedback.length).toBeGreaterThan(0);
    expect(markQuestion(mcq, { type: 'mcq', index: null }).correct).toBe(false);
  });

  it('gives partial credit for partly correct multiple selection', () => {
    expect(markQuestion(multi, { type: 'multi', indices: [0, 2] }).correct).toBe(true);
    const partial = markQuestion(multi, { type: 'multi', indices: [0] });
    expect(partial.correct).toBe(false);
    expect(partial.awarded).toBeGreaterThan(0);
    expect(partial.awarded).toBeLessThan(partial.max);
    const extra = markQuestion(multi, { type: 'multi', indices: [0, 1, 2] });
    expect(extra.correct).toBe(false);
    expect(extra.awarded).toBeLessThan(extra.max);
  });

  it('marks true/false', () => {
    expect(markQuestion(tf, { type: 'truefalse', value: false }).correct).toBe(true);
    expect(markQuestion(tf, { type: 'truefalse', value: true }).correct).toBe(false);
  });

  it('marks matching with partial credit', () => {
    expect(markQuestion(match, { type: 'match', pairs: { 0: 1, 1: 0 } }).awarded).toBe(2);
    const partial = markQuestion(match, { type: 'match', pairs: { 0: 1, 1: 1 } });
    expect(partial.correct).toBe(false);
    expect(partial.awarded).toBe(1);
    expect(markQuestion(match, { type: 'match', pairs: {} }).awarded).toBe(0);
  });

  it('marks ordering', () => {
    expect(markQuestion(order, { type: 'order', order: [0, 1, 2] }).correct).toBe(true);
    const wrong = markQuestion(order, { type: 'order', order: [2, 1, 0] });
    expect(wrong.correct).toBe(false);
    expect(wrong.awarded).toBeLessThan(3);
  });

  it('marks fill-in-the-blank text and numeric gaps', () => {
    expect(markQuestion(fill, { type: 'fill', values: ['sun', '4'] }).awarded).toBe(2);
    expect(markQuestion(fill, { type: 'fill', values: ['Sun', ' 4 '] }).correct).toBe(true);
    const partial = markQuestion(fill, { type: 'fill', values: ['sun', '5'] });
    expect(partial.correct).toBe(false);
    expect(partial.awarded).toBe(1);
    expect(markQuestion(fill, { type: 'fill', values: ['', ''] }).awarded).toBe(0);
  });

  it('marks numeric answers within tolerance and accepts units', () => {
    expect(markQuestion(numeric, { type: 'numeric', value: '50%' }).correct).toBe(true);
    expect(markQuestion(numeric, { type: 'numeric', value: '50.4' }).correct).toBe(true);
    expect(markQuestion(numeric, { type: 'numeric', value: '49' }).correct).toBe(false);
    expect(markQuestion(numeric, { type: 'numeric', value: '' }).correct).toBe(false);
  });

  it('marks written answers against the mark scheme as a guide', () => {
    const good = markQuestion(written, { type: 'written', text: 'Plants absorb light energy and use carbon dioxide and water to make glucose and oxygen.' });
    expect(good.max).toBe(3);
    expect(good.awarded).toBe(3);
    expect(good.correct).toBe(true);
    const partial = markQuestion(written, { type: 'written', text: 'Plants absorb light energy.' });
    expect(partial.awarded).toBeGreaterThan(0);
    expect(partial.awarded).toBeLessThan(3);
    const blank = markQuestion(written, { type: 'written', text: '' });
    expect(blank.awarded).toBe(0);
    expect(blank.feedback.length).toBeGreaterThan(0);
    const nonsense = markQuestion(written, { type: 'written', text: 'Bananas are yellow and round and quite tasty.' });
    expect(nonsense.awarded).toBeLessThan(3);
  });

  it('marks extended responses by band', () => {
    const empty = markQuestion(extended, { type: 'extended', text: '' });
    expect(empty.awarded).toBe(0);
    expect(empty.max).toBe(6);
    const weak = markQuestion(extended, { type: 'extended', text: 'I think it is good because it helps people.' });
    expect(weak.awarded).toBeGreaterThanOrEqual(0);
    expect(weak.awarded).toBeLessThanOrEqual(6);
    const strong = markQuestion(
      extended,
      { type: 'extended', text: 'However there are problems. Therefore we should weigh the evidence carefully. On the other hand some argue strongly. In evaluation the balance is clear because both sides have merit.' },
    );
    expect(strong.awarded).toBeGreaterThan(weak.awarded);
    expect(strong.max).toBe(6);
  });
});

describe('scoreResponses and helpers', () => {
  it('counts marks and questions', () => {
    const s = scoreResponses([mcq, tf], [{ type: 'mcq', index: 1 }, { type: 'truefalse', value: true }]);
    expect(s.awarded).toBe(1);
    expect(s.max).toBe(2);
    expect(s.percent).toBe(50);
    expect(s.correctCount).toBe(1);
    expect(s.total).toBe(2);
    expect(s.results).toHaveLength(2);
  });

  it('gives 100 percent when everything is correct', () => {
    const s = scoreResponses([mcq, numeric], [{ type: 'mcq', index: 1 }, { type: 'numeric', value: '50' }]);
    expect(s.percent).toBe(100);
    expect(s.correctCount).toBe(2);
  });

  it('reports marks per type', () => {
    expect(marksForQuestion(mcq)).toBe(1);
    expect(marksForQuestion(match)).toBe(2);
    expect(marksForQuestion(order)).toBe(3);
    expect(marksForQuestion(fill)).toBe(2);
    expect(marksForQuestion(written)).toBe(3);
    expect(marksForQuestion(extended)).toBe(6);
  });

  it('creates empty responses and detects unanswered questions', () => {
    const e = emptyResponse(match);
    expect(e.type).toBe('match');
    expect(isAnswered(match, e)).toBe(false);
    expect(isAnswered(mcq, { type: 'mcq', index: 0 })).toBe(true);
    expect(isAnswered(mcq, { type: 'mcq', index: null })).toBe(false);
    expect(isAnswered(fill, { type: 'fill', values: ['', ''] })).toBe(false);
    expect(isAnswered(fill, { type: 'fill', values: ['sun', ''] })).toBe(true);
    expect(isAnswered(tf, { type: 'truefalse', value: false })).toBe(true);
    expect(isAnswered(written, emptyResponse(written))).toBe(false);
  });

  it('never awards lesson credit when questions are skipped', () => {
    // No questions answered: no percentage, no credit (the old default of 0.8 is gone).
    expect(lessonScoreRatio({ answered: 0, totalQuestions: 4, awarded: 0, max: 0 })).toBe(0);
    expect(lessonScoreRatio({ answered: 0, totalQuestions: 1, awarded: 0, max: 0 })).toBe(0);
    // A skipped question invalidates the ratio even if the answered ones were right.
    expect(lessonScoreRatio({ answered: 3, totalQuestions: 4, awarded: 3, max: 3 })).toBe(0);
    // All questions answered: the honest ratio of awarded to available marks.
    expect(lessonScoreRatio({ answered: 2, totalQuestions: 2, awarded: 1, max: 2 })).toBe(0.5);
    expect(lessonScoreRatio({ answered: 3, totalQuestions: 3, awarded: 4, max: 4 })).toBe(1);
    // A lesson with no questions at all counts as explored.
    expect(lessonScoreRatio({ answered: 0, totalQuestions: 0, awarded: 0, max: 0 })).toBe(1);
  });
});
