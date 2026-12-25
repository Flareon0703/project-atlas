import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useAtlas } from '../state/store';
import { finishRevisionSession, gradeCard, type ActionOutcome } from '../state/actions';
import { dueCards, GRADE_LABEL, type CardGrade } from '../revision/srs';
import { getTutor } from '../data/tutors';
import { TutorCharacter } from '../components/characters/TutorCharacter';
import { TutorLine } from '../components/lesson/TutorLine';
import { BadgeMedal } from '../components/ui/BadgeMedal';
import { ProgressBar } from '../components/ui/Bits';
import { Icon } from '../components/ui/Icon';
import { speakTutor, stopSpeech, useSpeechState } from '../speech/useSpeech';
import './revision.css';

const GRADE_HINT: Record<CardGrade, string> = {
  again: 'Show again soon',
  hard: 'Shorter gap',
  good: 'Normal gap',
  easy: 'Longer gap',
};

export function RevisionSession() {
  const data = useAtlas();
  const settings = data.settings;
  const speech = useSpeechState();
  const [search] = useSearchParams();
  const wantAhead = search.get('mode') === 'ahead';

  const initial = useMemo(() => {
    const due = dueCards(data.cards);
    if (due.length > 0) return due.slice(0, 15).map((c) => c.id);
    const ahead = Object.values(data.cards).sort((a, b) => new Date(a.dueAt).getTime() - new Date(b.dueAt).getTime()).slice(0, 15);
    return ahead.map((c) => c.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [queue, setQueue] = useState<string[]>(initial);
  const [pos, setPos] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [reviews, setReviews] = useState(0);
  const [remembered, setRemembered] = useState(0);
  const [outcome, setOutcome] = useState<ActionOutcome | null>(null);
  const [done, setDone] = useState(false);
  const finishedRef = useRef(false);
  const gradeBtnRef = useRef<HTMLButtonElement>(null);

  const current = queue[pos] ? data.cards[queue[pos]] : undefined;
  const total = queue.length;

  useEffect(() => {
    if (revealed && gradeBtnRef.current) gradeBtnRef.current.focus();
  }, [revealed]);

  useEffect(() => () => { stopSpeech(); }, []);

  useEffect(() => {
    if (revealed || done || !current) return;
    if (settings.voiceMode === 'always') speakTutor('quill', current.front);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pos, revealed, done]);

  const complete = (count: number, correct: number) => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    stopSpeech();
    const out = finishRevisionSession({ cards: count, correct });
    setOutcome(out);
    setDone(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  if (done && outcome) {
    const pct = reviews > 0 ? Math.round((remembered / reviews) * 100) : 0;
    return (
      <div className="revision-summary card">
        <div className="revision-summary__art">
          <TutorCharacter tutorId="quill" size={180} expression="celebration" />
        </div>
        <div className="grow">
          <p className="page-head__eyebrow">Revision session</p>
          <h1>Lovely work — session complete</h1>
          <div className="row mb-2">
            <span className="chip chip--neutral">{reviews} card review{reviews === 1 ? '' : 's'}</span>
            <span className="chip chip--good">{remembered} remembered ({pct}%)</span>
            <span className="chip chip--sun">+{outcome.xpGained} XP</span>
            {outcome.leveledUp && <span className="chip chip--lilac">Level up! Level {outcome.level}</span>}
            {outcome.challengeCompleted && <span className="chip chip--sun">Daily challenge complete</span>}
          </div>
          <TutorLine tutorId="quill" text="Every card you reviewed today makes it more likely you will remember it next week. Come back tomorrow for your next small batch — or take a quick quiz if you want to check yourself." showCharacter={false} label="Quill · Revision tutor" autoSpeak />
          {outcome.newAchievements.length > 0 && (
            <div className="lesson-complete__badges">
              {outcome.newAchievements.map((a) => (
                <div key={a.id} className="lesson-complete__badge">
                  <BadgeMedal achievement={a} earned size={52} />
                  <div><strong>{a.title}</strong><div className="small muted">{a.description}</div></div>
                </div>
              ))}
            </div>
          )}
          <div className="row mt-2">
            <Link to="/revision" className="btn btn--primary btn--lg">Back to Revision Centre</Link>
            <Link to="/quiz/quick" className="btn btn--ghost btn--lg">Take a quick quiz</Link>
          </div>
        </div>
      </div>
    );
  }

  if (!current) {
    return (
      <div className="card">
        <h1>Nothing due today</h1>
        <p>You have no flashcards due for review. {Object.keys(data.cards).length === 0 ? 'Finish a lesson to create flashcards from its key facts.' : wantAhead ? 'Your deck is empty.' : 'You can still review ahead if you want.'}</p>
        <div className="row">
          {Object.keys(data.cards).length > 0 && <Link to="/revision/session?mode=ahead" className="btn btn--primary">Review ahead</Link>}
          <Link to="/revision" className="btn btn--ghost">Revision Centre</Link>
          <Link to="/learn" className="btn btn--ghost">Open Learn</Link>
        </div>
      </div>
    );
  }

  const quill = getTutor('quill');
  const speakingNow = speech.speaking && speech.activeTutorId === 'quill';

  const grade = (g: CardGrade) => {
    if (!current) return;
    gradeCard(current.id, g);
    const nextReviews = reviews + 1;
    const nextRemembered = remembered + (g === 'again' ? 0 : 1);
    setReviews(nextReviews);
    setRemembered(nextRemembered);
    let nextQueue = queue;
    if (g === 'again') nextQueue = [...queue, current.id];
    setQueue(nextQueue);
    setRevealed(false);
    if (pos + 1 >= nextQueue.length && g !== 'again') {
      complete(nextReviews, nextRemembered);
    } else {
      setPos(pos + 1);
    }
  };

  const endEarly = () => complete(reviews, remembered);

  return (
    <div className="rev-session">
      <header className="lesson-top">
        <Link to="/revision" className="btn btn--ghost btn--small" onClick={(e) => { e.preventDefault(); if (reviews > 0) endEarly(); }}>
          <Icon name="arrowLeft" size={16} /> End session
        </Link>
        <div className="lesson-top__title">
          <h1>Flashcard review</h1>
          <p className="small muted mb-0">Say or think of your answer first, then reveal it and be honest about how it felt.</p>
        </div>
        <div className="lesson-top__meta">
          <span className="chip chip--neutral">Card {Math.min(pos + 1, total)} of {total}</span>
          <span className="chip chip--good">{remembered} remembered</span>
        </div>
      </header>
      <div className="lesson-progress">
        <ProgressBar value={Math.min(1, pos / Math.max(1, total))} label="Session progress" tone="mint" />
      </div>

      <article className="flashcard" aria-live="polite">
        <p className="flashcard__label">Recall</p>
        <p className="flashcard__front">{current.front}</p>
        {!revealed ? (
          <button type="button" className="btn btn--primary btn--lg" onClick={() => setRevealed(true)}>
            Show answer <Icon name="eye" size={20} />
          </button>
        ) : (
          <>
            <hr className="flashcard__rule" />
            <p className="flashcard__label">Answer</p>
            <p className="flashcard__back">{current.back}</p>
            <div className="grade-grid" role="group" aria-label="How well did you remember?">
              {(['again', 'hard', 'good', 'easy'] as CardGrade[]).map((g, i) => (
                <button
                  key={g}
                  ref={i === 0 ? gradeBtnRef : undefined}
                  type="button"
                  className={`grade-btn grade-btn--${g}`}
                  onClick={() => grade(g)}
                >
                  <strong>{GRADE_LABEL[g]}</strong>
                  <span>{GRADE_HINT[g]}</span>
                </button>
              ))}
            </div>
          </>
        )}
      </article>

      {settings.voiceMode !== 'muted' && speech.supported && (
        <div className="row rev-session__speech">
          <button type="button" className="btn btn--small btn--ghost" onClick={() => (speakingNow ? stopSpeech() : speakTutor('quill', revealed ? `${current.front}. ${current.back}` : current.front))}>
            <Icon name={speakingNow ? 'stop' : 'speaker'} size={16} /> {speakingNow ? 'Stop reading' : revealed ? 'Read card and answer' : 'Read the question'}
          </button>
          <span className="tiny muted">Quill’s voice: {quill.voice.description}</span>
        </div>
      )}

      <p className="small muted center mt-2">Ending early still saves the cards you reviewed. Nothing is lost.</p>
    </div>
  );
}
