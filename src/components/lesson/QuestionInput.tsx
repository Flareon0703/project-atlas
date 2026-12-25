import { useMemo } from 'react';
import type { Question, Response } from '../../content/types';
import { seededRng, shuffle } from '../../lib/rng';
import { wordCount } from '../../lib/text';

interface Props {
  question: Question;
  response: Response;
  onChange: (next: Response) => void;
  disabled?: boolean;
}

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];

function isRight(question: Question, index: number): boolean {
  return question.type === 'multi' && question.answers.includes(index);
}

export function QuestionInput({ question, response, onChange, disabled = false }: Props) {
  // Stable shuffles for matching and ordering so answers are not given away by their position.
  const rightOrder = useMemo(() => {
    if (question.type !== 'match') return [];
    const idx = question.right.map((_, i) => i);
    const mixed = shuffle(idx, seededRng(`match:${question.id}`));
    if (mixed.length > 1 && mixed.every((v, i) => v === idx[i])) mixed.push(mixed.shift() as number);
    return mixed;
  }, [question]);

  const initialOrder = useMemo(() => {
    if (question.type !== 'order') return [];
    const idx = question.items.map((_, i) => i);
    const mixed = shuffle(idx, seededRng(`order:${question.id}`));
    if (mixed.length > 1 && mixed.every((v, i) => v === question.correctOrder[i])) mixed.push(mixed.shift() as number);
    return mixed;
  }, [question]);

  switch (question.type) {
    case 'mcq': {
      const r = response.type === 'mcq' ? response : { type: 'mcq' as const, index: null };
      return (
        <div className="q-options" role="radiogroup" aria-label="Answer options">
          {question.options.map((opt, i) => (
            <button
              key={i}
              type="button"
              role="radio"
              aria-checked={r.index === i}
              className={`q-option${r.index === i ? ' q-option--selected' : ''}`}
              disabled={disabled}
              onClick={() => onChange({ type: 'mcq', index: i })}
            >
              <span className="q-option__key" aria-hidden="true">{LETTERS[i]}</span>
              <span>{opt}</span>
            </button>
          ))}
        </div>
      );
    }
    case 'multi': {
      const r = response.type === 'multi' ? response : { type: 'multi' as const, indices: [] };
      const toggle = (i: number) => {
        const set = new Set(r.indices);
        if (set.has(i)) set.delete(i);
        else set.add(i);
        onChange({ type: 'multi', indices: [...set].sort((a, b) => a - b) });
      };
      return (
        <div className="q-options" role="group" aria-label="Select all correct options">
          <p className="q-hint-line">Select all that apply.</p>
          {question.options.map((opt, i) => {
            const on = r.indices.includes(i);
            return (
              <button
                key={i}
                type="button"
                role="checkbox"
                aria-checked={on}
                className={`q-option q-option--multi${on ? ' q-option--selected' : ''}`}
                disabled={disabled}
                onClick={() => toggle(i)}
              >
                <span className="q-option__key q-option__key--box" aria-hidden="true">{on ? '✓' : LETTERS[i]}</span>
                <span>{opt}</span>
              </button>
            );
          })}
        </div>
      );
    }
    case 'truefalse': {
      const r = response.type === 'truefalse' ? response : { type: 'truefalse' as const, value: null };
      return (
        <div className="q-tf" role="radiogroup" aria-label="True or false">
          {[true, false].map((v) => (
            <button
              key={String(v)}
              type="button"
              role="radio"
              aria-checked={r.value === v}
              className={`q-option q-option--tf${r.value === v ? ' q-option--selected' : ''}`}
              disabled={disabled}
              onClick={() => onChange({ type: 'truefalse', value: v })}
            >
              {v ? 'True' : 'False'}
            </button>
          ))}
        </div>
      );
    }
    case 'match': {
      const r = response.type === 'match' ? response : { type: 'match' as const, pairs: {} };
      return (
        <div className="q-match">
          <p className="q-hint-line">Choose the matching item for each one on the left.</p>
          {question.left.map((left, i) => (
            <label key={i} className="q-match__row">
              <span className="q-match__left">{left}</span>
              <select
                className="q-select"
                disabled={disabled}
                value={r.pairs[i] ?? ''}
                aria-label={`Match for ${left}`}
                onChange={(e) => {
                  const pairs = { ...r.pairs };
                  if (e.target.value === '') delete pairs[i];
                  else pairs[i] = Number(e.target.value);
                  onChange({ type: 'match', pairs });
                }}
              >
                <option value="">Choose…</option>
                {rightOrder.map((origIdx) => (
                  <option key={origIdx} value={origIdx}>
                    {question.right[origIdx]}
                  </option>
                ))}
              </select>
            </label>
          ))}
        </div>
      );
    }
    case 'order': {
      const r = response.type === 'order' && response.order.length === question.items.length ? response : { type: 'order' as const, order: initialOrder };
      const move = (pos: number, dir: -1 | 1) => {
        const target = pos + dir;
        if (target < 0 || target >= r.order.length) return;
        const order = [...r.order];
        [order[pos], order[target]] = [order[target], order[pos]];
        onChange({ type: 'order', order });
      };
      return (
        <div className="q-order">
          <p className="q-hint-line">Put these in the correct order using the up and down buttons.</p>
          <ol className="q-order__list">
            {r.order.map((itemIdx, pos) => (
              <li key={itemIdx} className="q-order__item">
                <span className="q-order__pos" aria-hidden="true">{pos + 1}</span>
                <span className="q-order__text">{question.items[itemIdx]}</span>
                {!disabled && (
                  <span className="q-order__btns">
                    <button type="button" className="icon-btn" aria-label={`Move “${question.items[itemIdx]}” up`} disabled={pos === 0} onClick={() => move(pos, -1)}>
                      ↑
                    </button>
                    <button type="button" className="icon-btn" aria-label={`Move “${question.items[itemIdx]}” down`} disabled={pos === r.order.length - 1} onClick={() => move(pos, 1)}>
                      ↓
                    </button>
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>
      );
    }
    case 'fill': {
      const r = response.type === 'fill' ? response : { type: 'fill' as const, values: question.blanks.map(() => '') };
      const parts = question.template.split(/(\[\[\d+\]\])/g);
      let gap = -1;
      return (
        <div className="q-fill">
          <p className="q-fill__sentence">
            {parts.map((part, i) => {
              if (/^\[\[\d+\]\]$/.test(part)) {
                gap += 1;
                const gi = gap;
                return (
                  <input
                    key={i}
                    className="q-input q-input--gap"
                    type="text"
                    disabled={disabled}
                    value={r.values[gi] ?? ''}
                    aria-label={`Gap ${gi + 1}`}
                    placeholder={`${gi + 1}`}
                    autoComplete="off"
                    onChange={(e) => {
                      const values = question.blanks.map((_, k) => r.values[k] ?? '');
                      values[gi] = e.target.value;
                      onChange({ type: 'fill', values });
                    }}
                    style={{ width: `${Math.max(4, Math.min(22, (r.values[gi] ?? '').length + 3))}ch` }}
                  />
                );
              }
              return <span key={i}>{part}</span>;
            })}
          </p>
        </div>
      );
    }
    case 'numeric': {
      const r = response.type === 'numeric' ? response : { type: 'numeric' as const, value: '' };
      return (
        <div className="q-numeric">
          <label className="q-field">
            <span className="q-field__label">Your answer{question.unit ? ` (in ${question.unit})` : ''}</span>
            <span className="q-numeric__row">
              <input
                className="q-input"
                type="text"
                inputMode="decimal"
                autoComplete="off"
                disabled={disabled}
                value={r.value}
                placeholder="Type a number"
                onChange={(e) => onChange({ type: 'numeric', value: e.target.value })}
              />
              {question.unit && <span className="q-numeric__unit">{question.unit}</span>}
            </span>
          </label>
        </div>
      );
    }
    case 'written':
    case 'extended': {
      const text = response.type === 'written' || response.type === 'extended' ? response.text : '';
      const wc = wordCount(text);
      const min = question.minWords;
      return (
        <div className="q-written">
          <label className="q-field">
            <span className="q-field__label">{question.type === 'extended' ? 'Write your extended answer' : 'Write your answer'}</span>
            <textarea
              className="q-textarea"
              rows={question.type === 'extended' ? 8 : 5}
              disabled={disabled}
              value={text}
              placeholder="Write in full sentences. Explain your reasoning."
              onChange={(e) => onChange({ type: question.type, text: e.target.value } as Response)}
            />
          </label>
          <p className={`q-wordcount${min && wc < min ? ' q-wordcount--low' : ''}`}>
            {wc} word{wc === 1 ? '' : 's'}{min ? ` · aim for at least ${min}` : ''}
          </p>
        </div>
      );
    }
    default:
      return null;
  }
}

export { isRight };
