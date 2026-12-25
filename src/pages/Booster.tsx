import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { selectBooster, collectTopicQuestions } from '../assessment/session';
import { findTopic, getDefaultSpecId, getTutorFor } from '../curriculum/catalog';
import { useAtlas } from '../state/store';
import { finishBooster, recordQuestionOutcomes, type ActionOutcome } from '../state/actions';
import type { ScoreSummary } from '../assessment/mark';
import { TutorCharacter } from '../components/characters/TutorCharacter';
import { TutorLine } from '../components/lesson/TutorLine';
import { QuizPlay, QuizReview, ScoreRing, type GradedItem } from '../components/lesson/QuizPlay';
import { Icon } from '../components/ui/Icon';
import { seedFromString } from '../lib/seed';

interface BoosterResult {
  outcome: ActionOutcome;
  score: ScoreSummary;
}

export function Booster() {
  const { courseId = '', topicId = '' } = useParams();
  const data = useAtlas();
  const found = findTopic(courseId, topicId);
  const course = found?.course;
  const topic = found?.topic;
  const specId = useMemo(() => (course ? data.profile?.subjects.find((s) => s.courseId === course.id)?.specId ?? getDefaultSpecId(course) : undefined), [data.profile, course]);
  const [phase, setPhase] = useState<'intro' | 'running' | 'result'>('intro');
  const [result, setResult] = useState<BoosterResult | null>(null);
  const [graded, setGraded] = useState<GradedItem[]>([]);
  const questions = useMemo(() => {
    if (!topic) return [];
    const missed = data.courses[courseId]?.topics[topicId]?.checkpoint?.missedQuestionIds ?? [];
    const list = selectBooster(topic, missed, seedFromString(`booster:${topic.id}`));
    return list.length > 0 ? list : collectTopicQuestions(topic, { includeBooster: false }).slice(0, 4);
  }, [topic, courseId, topicId, data.courses]);

  if (!course || !topic) {
    return (
      <div className="card">
        <h1>Booster not found</h1>
        <p>That topic does not exist in this course.</p>
        <Link to="/learn" className="btn btn--primary">Back to Learn</Link>
      </div>
    );
  }

  const backToPath = `/learn/course/${course.id}${specId ? `?spec=${encodeURIComponent(specId)}` : ''}`;
  const tutor = getTutorFor(course, topic);
  const checkpointHref = `/checkpoint/${course.id}/${topic.id}`;

  const onFinished = (score: ScoreSummary, list: GradedItem[]) => {
    const outcome = finishBooster(course.id, topic.id, { percent: score.percent, total: score.total });
    setGraded(list);
    setResult({ outcome, score });
    setPhase('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (phase === 'running' && questions.length > 0) {
    return (
      <QuizPlay
        questions={questions}
        title={`Booster practice · ${topic.title}`}
        exitTo={backToPath}
        exitLabel="Back to subject path"
        onGraded={(q, res) => recordQuestionOutcomes([{ question: q, correct: res.correct }], { courseId: course.id, topicId: topic.id })}
        onFinished={onFinished}
      />
    );
  }

  if (phase === 'result' && result) {
    return (
      <div className="checkpoint-result">
        <section className="card result-hero result-hero--pass">
          <div className="result-hero__art">
            <TutorCharacter tutor={tutor} size={160} expression="happy" />
          </div>
          <div className="grow">
            <p className="page-head__eyebrow">Booster practice · {topic.title}</p>
            <h1>Booster complete!</h1>
            <div className="row mb-2">
              <ScoreRing percent={result.score.percent} label="Booster score" />
              <div className="stack stack--sm">
                <span className="chip chip--sun">+{result.outcome.xpGained} XP</span>
                <span className="chip chip--neutral">{result.score.correctCount} of {result.score.total} fully correct</span>
                {result.outcome.leveledUp && <span className="chip chip--lilac">Level up! Level {result.outcome.level}</span>}
              </div>
            </div>
            <TutorLine tutorId={tutor.id} text="That is the spirit. You have warmed up the key ideas. When you feel ready, retake the checkpoint — and remember, you can come back to this booster any time." showCharacter={false} label={`${tutor.name} · ${tutor.role}`} />
            <div className="row mt-2">
              <Link to={checkpointHref} className="btn btn--primary btn--lg">Retake the checkpoint <Icon name="arrowRight" size={20} /></Link>
              <Link to={backToPath} className="btn btn--ghost btn--lg">Back to subject path</Link>
            </div>
            {data.courses[courseId]?.topics[topicId]?.checkpoint?.passed && <p className="small muted mt-1 mb-0">You have already passed this checkpoint. Extra practice still earns booster XP, but only once.</p>}
          </div>
        </section>
        <QuizReview graded={graded} />
      </div>
    );
  }

  return (
    <div className="checkpoint-intro card">
      <div className="row row--between mb-2">
        <Link to={backToPath} className="btn btn--ghost btn--small"><Icon name="arrowLeft" size={16} /> Subject path</Link>
        <span className="chip chip--good">Stepping stone</span>
      </div>
      <h1>Booster practice: {topic.title}</h1>
      <p className="lead">A short, friendly warm-up on the key ideas from this topic. It is for everyone — whether you have not taken the checkpoint yet or want another go after a tricky attempt.</p>
      <div className="row mb-2">
        <span className="chip chip--neutral">{questions.length} quick questions</span>
        <span className="chip chip--sun">+10 XP</span>
        <span className="chip chip--neutral">No timer · no penalty</span>
      </div>
      {questions.length === 0 ? (
        <div className="notice notice--warn">There are no booster questions for this topic yet. Go back to the path and review the lesson pages instead.</div>
      ) : (
        <>
          <TutorLine tutorId={tutor.id} text="Let us warm up with a few quick questions. If one feels hard, give it your best guess, then read the explanation. That is exactly how the ideas stick." showCharacter characterSize={120} expression="supportive" />
          <div className="row mt-2">
            <button type="button" className="btn btn--primary btn--lg" onClick={() => setPhase('running')}>
              Start booster <Icon name="arrowRight" size={20} />
            </button>
            <Link to={backToPath} className="btn btn--ghost btn--lg">Back to path</Link>
          </div>
        </>
      )}
    </div>
  );
}
