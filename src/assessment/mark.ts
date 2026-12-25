import type {
  ExtendedQuestion,
  FillQuestion,
  MarkResult,
  Question,
  Response,
  WrittenQuestion,
} from '../content/types';
import { containsSignal, normaliseAnswer, tokenise, wordCount } from '../lib/text';

export interface ScoreSummary {
  awarded: number;
  max: number;
  percent: number;
  correctCount: number;
  total: number;
  results: MarkResult[];
}

export function marksForQuestion(q: Question): number {
  switch (q.type) {
    case 'match':
      return q.left.length;
    case 'order':
      return q.items.length;
    case 'fill':
      return q.blanks.length;
    case 'written':
    case 'extended':
      return q.marks;
    default:
      return 1;
  }
}

/** Every Atlas question type can be auto-marked; written and extended answers are marked as a guide. */
export function isAutoMarkable(_q: Question): boolean {
  return true;
}

export function blankCount(q: FillQuestion): number {
  const markers = q.template.match(/\[\[\d+\]\]/g);
  return markers ? markers.length : q.blanks.length;
}

export function parseNumeric(input: string): number | null {
  let s = String(input ?? '').trim().replace(/,/g, '').replace(/^£|\$$/g, '').trim();
  if (!s) return null;
  s = s.replace(/[−–—]/g, '-').replace(/\s+/g, ' ');
  // Accept simple fractions such as 3/4.
  const frac = s.match(/^(-?\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)$/);
  if (frac) {
    const den = Number(frac[2]);
    return den === 0 ? null : Number(frac[1]) / den;
  }
  // Remove trailing units or percent signs: "12 cm", "50%", "7.5 kg".
  s = s.replace(/%$/, '').replace(/\s*[a-zA-Z°]+$/, '').trim();
  if (!/^-?\d+(?:\.\d+)?$/.test(s)) return null;
  const n = Number(s);
  return Number.isFinite(n) ? n : null;
}

function withinTolerance(value: number, answer: number, tolerance: number): boolean {
  const tol = Math.max(tolerance, Math.abs(answer) * 1e-9);
  return Math.abs(value - answer) <= tol + 1e-12;
}

function result(correct: boolean, awarded: number, max: number, feedback: string, extra: Partial<MarkResult> = {}): MarkResult {
  return { correct, awarded, max, ratio: max > 0 ? Math.max(0, Math.min(1, awarded / max)) : 0, feedback, ...extra };
}

function markFill(q: FillQuestion, r: Extract<Response, { type: 'fill' }>): MarkResult {
  const values = r.values ?? [];
  let awarded = 0;
  const notes: string[] = [];
  q.blanks.forEach((blank, i) => {
    const raw = (values[i] ?? '').trim();
    let ok = false;
    if (raw !== '') {
      if (blank.numeric) {
        const v = parseNumeric(raw);
        const target = parseNumeric(blank.answers[0] ?? '');
        if (v !== null && target !== null) ok = withinTolerance(v, target, blank.tolerance ?? 0.001);
      }
      if (!ok) {
        const norm = normaliseAnswer(raw);
        ok = blank.answers.some((a) => normaliseAnswer(a) === norm);
      }
    }
    if (ok) awarded += 1;
    else notes.push(`Gap ${i + 1}${raw ? `: “${raw}” is not accepted` : ' is empty'}`);
  });
  const max = q.blanks.length;
  const correct = awarded === max;
  return result(correct, awarded, max, correct ? `All ${max} gaps are correct.` : `${awarded} of ${max} gaps correct.`, {
    detail: correct ? undefined : notes.join(' · '),
    missed: correct ? undefined : q.blanks.filter((_, i) => !normaliseAnswer(values[i] ?? '') || !q.blanks[i].answers.some((a) => normaliseAnswer(a) === normaliseAnswer(values[i] ?? ''))).map((b) => b.answers[0] ?? ''),
  });
}

function markNumeric(q: Extract<Question, { type: 'numeric' }>, r: Extract<Response, { type: 'numeric' }>): MarkResult {
  const v = parseNumeric(r.value);
  if (v === null) {
    return result(false, 0, 1, r.value?.trim() ? 'That is not a number Atlas can read. Write your answer as a number, for example 12 or 3.5.' : 'No answer entered.');
  }
  const ok = withinTolerance(v, q.answer, q.tolerance ?? 0.001);
  return result(ok, ok ? 1 : 0, 1, ok ? 'Correct.' : 'Not quite — check your working and try again in the booster.', {
    detail: ok ? undefined : `You entered ${v}.`,
  });
}

function markWritten(q: WrittenQuestion, r: Extract<Response, { type: 'written' }>): MarkResult {
  const text = r.text ?? '';
  const tokens = tokenise(text);
  const words = wordCount(text);
  const matched: string[] = [];
  const missed: string[] = [];
  for (const point of q.markScheme) {
    const signals = point.accepted.length > 0 ? point.accepted : [point.text];
    if (signals.some((s) => containsSignal(tokens, s))) matched.push(point.text);
    else missed.push(point.text);
  }
  let awarded = Math.min(q.marks, matched.length);
  const required = Math.min(q.marks, q.requiredCount ?? q.marks);
  const lengthOk = !q.minWords || words >= q.minWords;
  if (!lengthOk) awarded = Math.min(awarded, Math.max(0, q.marks - 1));
  const correct = awarded >= required && lengthOk;
  let feedback: string;
  if (awarded === q.marks && lengthOk) feedback = `Full marks — your answer includes all ${q.marks} marking points.`;
  else if (awarded === 0) feedback = 'No marking points spotted yet. Compare your answer with the model answer.';
  else feedback = `You included ${awarded} of ${q.marks} marking points.${lengthOk ? '' : ` Write at least ${q.minWords} words for full credit.`}`;
  return result(correct, awarded, q.marks, feedback, {
    matched,
    missed,
    needsSelfCheck: true,
    detail: 'Auto-marking is a guide. Compare your wording with the model answer and your teacher’s mark scheme.',
  });
}

function markExtended(q: ExtendedQuestion, r: Extract<Response, { type: 'extended' }>): MarkResult {
  const text = r.text ?? '';
  const tokens = tokenise(text);
  const words = wordCount(text);
  const sorted = [...q.bands].sort((a, b) => b.marks - a.marks);
  const minWords = q.minWords ?? 0;
  const evaluated = sorted.map((band) => {
    const hits = band.signals.filter((s) => containsSignal(tokens, s));
    return { band, hits, ratio: band.signals.length > 0 ? hits.length / band.signals.length : 0 };
  });
  let chosen: (typeof evaluated)[number] | undefined;
  for (const e of evaluated) {
    if (e.ratio < 0.5) continue;
    if (words < minWords && e.band.marks >= q.marks && sorted.length > 1) continue;
    chosen = e;
    break;
  }
  if (!chosen) {
    if (tokens.length === 0) return result(false, 0, q.marks, 'No answer written yet.', { needsSelfCheck: true, band: 'No level yet' });
    return result(false, 0, q.marks, `No level descriptors matched yet.${minWords ? ` Aim for at least ${minWords} words.` : ''} Compare your answer with the model answer.`, {
      needsSelfCheck: true,
      band: 'Below level 1',
      detail: q.guidance,
    });
  }
  const awarded = Math.min(q.marks, chosen.band.marks);
  const correct = awarded / q.marks >= 0.6 && (words >= minWords || awarded < q.marks);
  const lengthNote = words < minWords ? ` Your answer is ${words} words; aim for at least ${minWords}.` : '';
  return result(correct, awarded, q.marks, `Indicative level: ${chosen.band.level} (${awarded}/${q.marks}).${lengthNote} This is an estimate — check the model answer and mark scheme.`, {
    band: chosen.band.level,
    matched: chosen.hits,
    missed: chosen.band.signals.filter((s) => !chosen!.hits.includes(s)),
    needsSelfCheck: true,
    detail: `${chosen.band.descriptor} ${q.guidance}`.trim(),
  });
}

/** Mark one response against an Atlas question. Never throws on empty or malformed responses. */
export function markQuestion(q: Question, r: Response): MarkResult {
  if (!r) return result(false, 0, marksForQuestion(q), 'No answer given.');
  switch (q.type) {
    case 'mcq': {
      if (r.type !== 'mcq' || r.index === null) return result(false, 0, 1, 'No option selected.');
      const ok = r.index === q.answer;
      return result(ok, ok ? 1 : 0, 1, ok ? 'Correct.' : 'Not quite. Read the explanation and see why.', {
        detail: ok ? undefined : `You chose “${q.options[r.index] ?? '—'}”.`,
      });
    }
    case 'multi': {
      if (r.type !== 'multi') return result(false, 0, 1, 'No options selected.');
      const selected = new Set(r.indices ?? []);
      const answers = new Set(q.answers);
      const correctHits = [...selected].filter((i) => answers.has(i)).length;
      const wrong = [...selected].filter((i) => !answers.has(i)).length;
      const exact = correctHits === answers.size && wrong === 0;
      const ratio = Math.max(0, (correctHits - wrong) / Math.max(1, answers.size));
      const awarded = exact ? 1 : Math.min(0.5, ratio);
      const feedback = exact
        ? 'Correct — you selected every right option and nothing else.'
        : `You selected ${correctHits} of ${answers.size} correct options${wrong ? ` and ${wrong} incorrect option${wrong > 1 ? 's' : ''}` : ''}.`;
      return result(exact, awarded, 1, feedback, { missed: exact ? undefined : q.answers.filter((i) => !selected.has(i)).map((i) => q.options[i]) });
    }
    case 'truefalse': {
      if (r.type !== 'truefalse' || r.value === null) return result(false, 0, 1, 'No answer selected.');
      const ok = r.value === q.answer;
      return result(ok, ok ? 1 : 0, 1, ok ? 'Correct.' : `Not quite — the statement is ${q.answer ? 'true' : 'false'}.`);
    }
    case 'match': {
      if (r.type !== 'match') return result(false, 0, q.left.length, 'No pairs made.');
      let awarded = 0;
      const missed: string[] = [];
      q.left.forEach((item, i) => {
        if (r.pairs && r.pairs[i] === q.pairs[i]) awarded += 1;
        else missed.push(item);
      });
      const correct = awarded === q.left.length;
      return result(correct, awarded, q.left.length, correct ? 'Every pair is correct.' : `${awarded} of ${q.left.length} pairs correct.`, {
        missed: correct ? undefined : missed,
      });
    }
    case 'order': {
      if (r.type !== 'order') return result(false, 0, q.items.length, 'Nothing to mark.');
      let awarded = 0;
      q.correctOrder.forEach((itemIdx, pos) => {
        if (r.order && r.order[pos] === itemIdx) awarded += 1;
      });
      const correct = awarded === q.items.length;
      return result(correct, awarded, q.items.length, correct ? 'Perfect order.' : `${awarded} of ${q.items.length} items are in the right place.`);
    }
    case 'fill':
      if (r.type !== 'fill') return result(false, 0, q.blanks.length, 'No answers entered.');
      return markFill(q, r);
    case 'numeric':
      if (r.type !== 'numeric') return result(false, 0, 1, 'No answer entered.');
      return markNumeric(q, r);
    case 'written':
      if (r.type !== 'written') return result(false, 0, q.marks, 'No answer written.');
      return markWritten(q, r);
    case 'extended':
      if (r.type !== 'extended') return result(false, 0, q.marks, 'No answer written.');
      return markExtended(q, r);
    default:
      return result(false, 0, 1, 'This question type is not supported.');
  }
}

export function scoreResponses(questions: Question[], responses: Response[]): ScoreSummary {
  const results = questions.map((q, i) => markQuestion(q, responses[i]));
  const awarded = results.reduce((s, r) => s + r.awarded, 0);
  const max = results.reduce((s, r) => s + r.max, 0);
  return {
    awarded,
    max,
    percent: max > 0 ? Math.round((awarded / max) * 100) : 0,
    correctCount: results.filter((r) => r.correct).length,
    total: questions.length,
    results,
  };
}

export function responseText(q: Question, r: Response | undefined): string {
  if (!r) return 'No answer';
  switch (r.type) {
    case 'mcq':
      return r.index === null ? 'No answer' : q.type === 'mcq' ? q.options[r.index] ?? '—' : '—';
    case 'multi':
      return q.type === 'multi' && r.indices.length > 0 ? r.indices.map((i) => q.options[i]).join('; ') : 'No answer';
    case 'truefalse':
      return r.value === null ? 'No answer' : r.value ? 'True' : 'False';
    case 'match':
      return q.type === 'match'
        ? q.left.map((l, i) => `${l} → ${r.pairs[i] !== undefined ? q.right[r.pairs[i]] : '—'}`).join('; ')
        : '—';
    case 'order':
      return q.type === 'order' ? r.order.map((i) => q.items[i]).join(' → ') : '—';
    case 'fill':
      return r.values.map((v, i) => `Gap ${i + 1}: ${v || '—'}`).join('; ');
    case 'numeric':
      return r.value || 'No answer';
    case 'written':
    case 'extended':
      return r.text || 'No answer';
    default:
      return '—';
  }
}

export function emptyResponse(q: Question): Response {
  switch (q.type) {
    case 'mcq':
      return { type: 'mcq', index: null };
    case 'multi':
      return { type: 'multi', indices: [] };
    case 'truefalse':
      return { type: 'truefalse', value: null };
    case 'match':
      return { type: 'match', pairs: {} };
    case 'order':
      return { type: 'order', order: q.items.map((_, i) => i) };
    case 'fill':
      return { type: 'fill', values: q.blanks.map(() => '') };
    case 'numeric':
      return { type: 'numeric', value: '' };
    default:
      return { type: 'written', text: '' };
  }
}

export function isAnswered(q: Question, r: Response | undefined): boolean {
  if (!r) return false;
  switch (r.type) {
    case 'mcq':
      return r.index !== null;
    case 'multi':
      return r.indices.length > 0;
    case 'truefalse':
      return r.value !== null;
    case 'match':
      return Object.keys(r.pairs).length >= (q.type === 'match' ? q.left.length : 0);
    case 'order':
      return true;
    case 'fill':
      return r.values.some((v) => v.trim() !== '');
    case 'numeric':
      return r.value.trim() !== '';
    case 'written':
    case 'extended':
      return r.text.trim().length > 0;
    default:
      return false;
  }
}
