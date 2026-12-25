import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import type { MarkResult, Question, Response } from '../../content/types';
import { emptyResponse, scoreResponses, type ScoreSummary } from '../../assessment/mark';
import { QuestionView } from './QuestionView';
import { ProgressBar } from '../ui/Bits';
import { Icon } from '../ui/Icon';

export interface GradedItem {
  question: Question;
  response: Response;
  result: MarkResult;
}

export interface QuizPlayProps {
  questions: Question[];
  title: string;
  exitTo: string;
  exitLabel: string;
  /** Countdown in seconds. When it reaches zero the quiz finishes automatically. */
  timerSeconds?: number;
  onGraded?: (q: Question, result: MarkResult, response: Response) => void;
  onFinished: (score: ScoreSummary, graded: GradedItem[], minutes: number) => void;
}

/** Shared one-question-at-a-time quiz runner used by checkpoints, boosters, mocks and quick quizzes. */
export function QuizPlay({ questions, title, exitTo, exitLabel, timerSeconds, onGraded, onFinished }: QuizPlayProps) {
  const [qIndex, setQIndex] = useState(0);
  const [graded, setGraded] = useState<Record<string, GradedItem>>({});
  const [remaining, setRemaining] = useState(timerSeconds ?? 0);
  const startedAt = useRef(Date.now());
  const finished = useRef(false);
  const q = questions[qIndex];
  const currentGraded = q ? graded[q.id] : undefined;

  const finish = () => {
    if (finished.current) return;
    finished.current = true;
    const responses = questions.map((question) => graded[question.id]?.response ?? emptyResponse(question));
    const score = scoreResponses(questions, responses);
    const list: GradedItem[] = questions.map((question, i) => {
      const existing = graded[question.id];
      if (existing) return existing;
      // Unanswered questions (only possible when the timer runs out) are marked from an empty response.
      const result = score.results[i];
      return { question, response: responses[i], result };
    });
    const minutes = Math.max(0.1, (Date.now() - startedAt.current) / 60000);
    onFinished(score, list, minutes);
  };

  useEffect(() => {
    if (!timerSeconds) return undefined;
    const timer = setInterval(() => {
      setRemaining((r) => Math.max(0, r - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [timerSeconds]);

  useEffect(() => {
    if (!timerSeconds) return;
    if (remaining <= 0 && !finished.current) {
      // Time is up: finish with whatever has been answered.
      const responses = questions.map((question) => graded[question.id]?.response ?? emptyResponse(question));
      const score = scoreResponses(questions, responses);
      const list: GradedItem[] = questions.map((question, i) => graded[question.id] ?? { question, response: responses[i], result: score.results[i] });
      finished.current = true;
      onFinished(score, list, timerSeconds / 60);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [remaining]);

  const answeredCount = useMemo(() => Object.keys(graded).length, [graded]);
  const isLast = qIndex >= questions.length - 1;
  const mins = Math.floor(remaining / 60);
  const secs = remaining % 60;

  if (!q) return null;

  return (
    <div className="quiz-play">
      <header className="lesson-top">
        <Link to={exitTo} className="btn btn--ghost btn--small">
          <Icon name="arrowLeft" size={16} /> {exitLabel}
        </Link>
        <div className="lesson-top__title">
          <h1>{title}</h1>
        </div>
        <div className="lesson-top__meta">
          <span className="chip chip--neutral">{answeredCount} of {questions.length} answered</span>
          {timerSeconds ? <span className={`chip ${remaining < 60 ? 'chip--bad' : 'chip--sun'}`} aria-live="off"><Icon name="clock" size={14} /> {mins}:{String(secs).padStart(2, '0')}</span> : null}
        </div>
      </header>
      <div className="lesson-progress">
        <ProgressBar value={(qIndex + (currentGraded ? 1 : 0)) / questions.length} label="Quiz progress" tone="sun" />
      </div>

      {timerSeconds && remaining < 60 && remaining > 0 && <div className="notice notice--warn mb-2">One minute left. Answer what you can — unanswered questions simply score zero and you can try again.</div>}

      <QuestionView
        key={q.id}
        question={q}
        index={qIndex}
        total={questions.length}
        onGraded={(result, response) => {
          setGraded((prev) => {
            if (prev[q.id]) return prev;
            return { ...prev, [q.id]: { question: q, response, result } };
          });
          onGraded?.(q, result, response);
        }}
        footer={
          currentGraded ? (
            isLast ? (
              <button type="button" className="btn btn--accent btn--lg" onClick={finish}>
                Finish and see results <Icon name="check" size={20} />
              </button>
            ) : (
              <button type="button" className="btn btn--primary" onClick={() => setQIndex((i) => i + 1)}>
                Next question <Icon name="arrowRight" size={18} />
              </button>
            )
          ) : null
        }
      />
    </div>
  );
}

/** Review list of every question with the learner's answer and feedback. */
export function QuizReview({ graded }: { graded: GradedItem[] }) {
  return (
    <section className="quiz-review">
      <h2>Review your answers</h2>
      <p className="muted small">Every question is shown with your answer, the marking feedback and the explanation. Reviewing mistakes is where most learning happens.</p>
      <div className="stack">
        {graded.map((g, i) => (
          <QuestionView key={g.question.id} question={g.question} index={i} total={graded.length} review={{ response: g.response, result: g.result }} />
        ))}
      </div>
    </section>
  );
}

export function ScoreRing({ percent, label }: { percent: number; label?: string }) {
  const p = Math.max(0, Math.min(100, Math.round(percent)));
  const tone = p >= 80 ? '#1f9d55' : p >= 50 ? '#d98a1c' : '#d63f37';
  return (
    <div className="score-ring" style={{ background: `conic-gradient(${tone} ${p * 3.6}deg, #e6eefc 0deg)` }} role="img" aria-label={`${label ?? 'Score'}: ${p} percent`}>
      <span className="score-ring__inner">
        <span className="score-ring__num">{p}%</span>
        {label && <span className="score-ring__label">{label}</span>}
      </span>
    </div>
  );
}
