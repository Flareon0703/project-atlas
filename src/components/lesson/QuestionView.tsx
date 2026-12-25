import { useEffect, useState, type ReactNode } from 'react';
import type { MarkResult, Question, Response } from '../../content/types';
import { emptyResponse, isAnswered, markQuestion, marksForQuestion, responseText } from '../../assessment/mark';
import { RichText } from './Inline';
import { QuestionInput } from './QuestionInput';
import './lesson.css';

const TYPE_LABEL: Record<Question['type'], string> = {
  mcq: 'Multiple choice',
  multi: 'Multiple selection',
  truefalse: 'True or false',
  match: 'Matching',
  order: 'Ordering',
  fill: 'Fill the gaps',
  numeric: 'Numerical answer',
  written: 'Short written answer',
  extended: 'Extended answer',
};

export interface QuestionViewProps {
  question: Question;
  index?: number;
  total?: number;
  onGraded?: (result: MarkResult, response: Response) => void;
  /** Extra controls shown after grading (for example a Next button). */
  footer?: ReactNode;
  /** Show a pre-marked response instead of an answer form. */
  review?: { response: Response; result: MarkResult };
  /** Hide the "Check answer" button and grade immediately when the learner responds? Not used by default. */
  hideMeta?: boolean;
}

function heading(result: MarkResult): string {
  if (result.needsSelfCheck) return result.ratio >= 0.6 ? 'Good answer — check it against the mark scheme' : 'Compare your answer with the mark scheme';
  if (result.correct) return 'Correct!';
  if (result.ratio > 0) return 'Partly right';
  return 'Not quite';
}

export function QuestionView({ question, index, total, onGraded, footer, review, hideMeta = false }: QuestionViewProps) {
  const [response, setResponse] = useState<Response>(() => (review ? review.response : emptyResponse(question)));
  const [result, setResult] = useState<MarkResult | null>(review ? review.result : null);
  const [showHint, setShowHint] = useState(false);
  const max = marksForQuestion(question);
  const answered = isAnswered(question, response);
  const locked = Boolean(result);

  // Reset when the question changes (for example when a quiz moves on to the next question).
  useEffect(() => {
    if (review) {
      setResponse(review.response);
      setResult(review.result);
    } else {
      setResponse(emptyResponse(question));
      setResult(null);
    }
    setShowHint(false);
  }, [question.id, review]);

  const submit = () => {
    if (locked || !answered) return;
    const r = markQuestion(question, response);
    setResult(r);
    onGraded?.(r, response);
  };

  const tone = result ? (result.correct ? 'good' : result.ratio > 0 ? 'part' : 'low') : '';

  return (
    <article className="qcard" aria-label={`Question: ${question.prompt}`}>
      {!hideMeta && (
        <header className="qcard__meta">
          {typeof index === 'number' && typeof total === 'number' && (
            <span className="qcard__count">
              Question {index + 1} of {total}
            </span>
          )}
          <span className="qcard__type">{TYPE_LABEL[question.type]}</span>
          <span className="qcard__marks">
            {max} mark{max === 1 ? '' : 's'}
          </span>
        </header>
      )}

      <h3 className="qcard__prompt">
        <RichText text={question.prompt} />
      </h3>

      {question.type === 'extended' && (
        <div className="callout callout--tip qcard__guidance">
          <strong>How to structure your answer:</strong> {question.guidance}
        </div>
      )}

      <QuestionInput question={question} response={response} onChange={setResponse} disabled={locked} />

      {!locked && (
        <div className="qcard__actions">
          <button type="button" className="btn btn--primary" disabled={!answered} onClick={submit}>
            Check answer
          </button>
          {!showHint && (
            <button type="button" className="btn btn--ghost" onClick={() => setShowHint(true)}>
              Show me a hint
            </button>
          )}
        </div>
      )}

      {showHint && !locked && (
        <p className="qcard__hint">
          <strong>Hint:</strong> {question.hint ?? 'Re-read the question and underline what it asks. Which idea from the lesson does it remind you of?'}
        </p>
      )}

      {result && (
        <section className={`feedback feedback--${tone}`} aria-live="polite">
          <h4 className="feedback__title">{heading(result)}</h4>
          {review && (
            <p className="feedback__your">
              <strong>Your answer:</strong> {responseText(question, response)}
            </p>
          )}
          <p className="feedback__line">{result.feedback}</p>

          {result.matched && result.matched.length > 0 && result.needsSelfCheck && (
            <div className="feedback__points">
              <strong>You included:</strong>
              <ul>
                {result.matched.map((m, i) => (
                  <li key={i}>{m}</li>
                ))}
              </ul>
            </div>
          )}
          {result.missed && result.missed.length > 0 && (
            <div className="feedback__points">
              <strong>{result.needsSelfCheck ? 'Marking points you have not mentioned yet:' : 'Look again at:'}</strong>
              <ul>
                {result.missed.map((m, i) => (
                  <li key={i}>{m}</li>
                ))}
              </ul>
            </div>
          )}

          <p className="feedback__why">
            <strong>Why:</strong> {question.explanation}
          </p>

          {result.needsSelfCheck && (
            <details className="feedback__model">
              <summary>Show the model answer</summary>
              <p>{question.type === 'written' || question.type === 'extended' ? question.modelAnswer : ''}</p>
              <p className="feedback__note">{result.detail}</p>
            </details>
          )}
          {result.detail && !result.needsSelfCheck && <p className="feedback__note">{result.detail}</p>}
          {question.origin === 'ai' && <p className="feedback__note">This question was generated by AI as extra practice. It is not verified Atlas content.</p>}
        </section>
      )}

      {footer && <div className="qcard__footer">{footer}</div>}
    </article>
  );
}
