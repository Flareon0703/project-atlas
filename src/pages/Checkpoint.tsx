import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import type { ScoreSummary } from '../assessment/mark';
import { buildCoursePath, canOpenCheckpoint } from '../curriculum/progress';
import { findTopic, getDefaultSpecId, getTutorFor } from '../curriculum/catalog';
import { useAtlas } from '../state/store';
import { finishCheckpoint, recordQuestionOutcomes, type ActionOutcome } from '../state/actions';
import { TutorCharacter } from '../components/characters/TutorCharacter';
import { TutorLine } from '../components/lesson/TutorLine';
import { QuizPlay, QuizReview, ScoreRing, type GradedItem } from '../components/lesson/QuizPlay';
import { BadgeMedal } from '../components/ui/BadgeMedal';
import { Icon } from '../components/ui/Icon';
import { speechEngine } from '../speech/engine';

interface CheckpointResult {
  outcome: ActionOutcome;
  passed: boolean;
  firstPass: boolean;
  score: ScoreSummary;
}

export function Checkpoint() {
  const { courseId = '', topicId = '' } = useParams();
  const data = useAtlas();
  const found = findTopic(courseId, topicId);
  const course = found?.course;
  const topic = found?.topic;
  const specId = useMemo(() => {
    if (!course) return undefined;
    return data.profile?.subjects.find((s) => s.courseId === course.id)?.specId ?? getDefaultSpecId(course);
  }, [data.profile, course]);
  const path = useMemo(() => (course ? buildCoursePath(course, data.courses[course.id], specId) : undefined), [course, data.courses, specId]);

  const [phase, setPhase] = useState<'intro' | 'running' | 'result'>('intro');
  const [result, setResult] = useState<CheckpointResult | null>(null);
  const [graded, setGraded] = useState<GradedItem[]>([]);

  if (!course || !topic) {
    return (
      <div className="card">
        <h1>Checkpoint not found</h1>
        <p>That topic does not exist in this course.</p>
        <Link to="/learn" className="btn btn--primary">Back to Learn</Link>
      </div>
    );
  }

  const backToPath = `/learn/course/${course.id}${specId ? `?spec=${encodeURIComponent(specId)}` : ''}`;
  const tutor = getTutorFor(course, topic);
  const cp = topic.checkpoint;

  if (!cp) {
    return (
      <div className="card">
        <h1>No checkpoint for this topic</h1>
        <p>This topic does not have a checkpoint yet.</p>
        <Link to={backToPath} className="btn btn--primary">Back to the learning path</Link>
      </div>
    );
  }

  const allowed = path ? canOpenCheckpoint(path, topicId) : false;
  if (!allowed) {
    return (
      <div className="card">
        <span className="chip chip--neutral"><Icon name="lock" size={14} /> Locked</span>
        <h1>{cp.title} is not unlocked yet</h1>
        <p>Complete every lesson in <strong>{topic.title}</strong> first, then come back. The checkpoint uses questions from those lessons only.</p>
        <Link to={backToPath} className="btn btn--primary">Back to the learning path</Link>
      </div>
    );
  }

  const prev = data.courses[course.id]?.topics[topic.id]?.checkpoint;
  const node = path?.topics.find((t) => t.topic.id === topic.id);
  const nextTopicNode = path && node ? path.topics.find((t) => t.index === node.index + 1) : undefined;
  const nextLesson = nextTopicNode?.lessons.find((l) => l.state === 'available' || l.state === 'in-progress');

  const start = () => {
    setResult(null);
    setGraded([]);
    setPhase('running');
  };

  const onFinished = (score: ScoreSummary, list: GradedItem[]) => {
    const res = finishCheckpoint(course.id, topic, {
      percent: score.percent,
      missedQuestionIds: list.filter((g) => !g.result.correct).map((g) => g.question.id),
    });
    setGraded(list);
    setResult({ ...res, score });
    setPhase('result');
    speechEngine.stop();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (phase === 'running') {
    return (
      <QuizPlay
        questions={cp.questions}
        title={cp.title}
        exitTo={backToPath}
        exitLabel="Back to subject path"
        onGraded={(q, res) => recordQuestionOutcomes([{ question: q, correct: res.correct }], { courseId: course.id, topicId: topic.id })}
        onFinished={onFinished}
      />
    );
  }

  if (phase === 'result' && result) {
    const { passed, firstPass, outcome, score } = result;
    const quillLine = passed
      ? `Excellent work — you passed with ${score.percent}%. ${node?.index !== undefined && nextTopicNode ? `The next topic, “${nextTopicNode.topic.title}”, is now unlocked.` : 'You have completed every topic currently published in this course.'}`
      : `You scored ${score.percent}%. The pass mark is ${cp.passMark}%. That is completely okay — this is how we find the gaps. Look at the review below, try the booster practice, then retake the checkpoint. You can try as many times as you like.`;
    return (
      <div className="checkpoint-result">
        <section className={`card result-hero ${passed ? 'result-hero--pass' : 'result-hero--fail'}`}>
          <div className="result-hero__art">
            <TutorCharacter tutor={tutor} size={170} expression={passed ? 'celebration' : 'supportive'} />
          </div>
          <div className="grow">
            <p className="page-head__eyebrow">{topic.title} · Checkpoint</p>
            <h1>{passed ? 'Checkpoint passed!' : 'Not passed yet — keep going'}</h1>
            <div className="row mb-2">
              <ScoreRing percent={score.percent} label="Your score" />
              <div className="stack stack--sm">
                <span className="chip chip--neutral">Pass mark {cp.passMark}%</span>
                <span className="chip chip--neutral">{score.correctCount} of {score.total} questions fully correct</span>
                {outcome.xpGained > 0 ? <span className="chip chip--sun">+{outcome.xpGained} XP</span> : <span className="chip chip--neutral">No XP this time</span>}
                {outcome.leveledUp && <span className="chip chip--lilac">Level up! Level {outcome.level}</span>}
                {prev && <span className="chip chip--neutral">Attempt {prev.attempts}</span>}
              </div>
            </div>
            <TutorLine tutorId={passed ? tutor.id : 'quill'} text={quillLine} showCharacter={false} label={passed ? `${tutor.name} · ${tutor.role}` : 'Quill · Revision tutor'} autoSpeak />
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
              {passed && nextTopicNode && nextLesson && (
                <Link to={`/learn/${course.id}/${nextTopicNode.topic.id}/${nextLesson.lesson.id}`} className="btn btn--primary btn--lg">
                  Start next topic <Icon name="arrowRight" size={20} />
                </Link>
              )}
              {passed && node?.index !== undefined && !nextTopicNode && (
                <Link to="/revision" className="btn btn--primary btn--lg">Revise with Quill</Link>
              )}
              {!passed && (
                <>
                  {(topic.booster?.length ?? 0) > 0 && (
                    <Link to={`/booster/${course.id}/${topic.id}`} className="btn btn--primary btn--lg">Try booster practice</Link>
                  )}
                  <button type="button" className="btn btn--ghost btn--lg" onClick={start}>Retake checkpoint</button>
                </>
              )}
              <Link to={backToPath} className={`btn ${passed ? 'btn--ghost' : 'btn--ghost'} btn--lg`}>Back to subject path</Link>
            </div>
            {passed && !firstPass && <p className="small muted mt-1 mb-0">Retakes are great practice. XP is awarded for the first pass only, so no one can farm it.</p>}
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
        <span className="chip chip--neutral">{topic.strand}</span>
      </div>
      <h1>{cp.title}</h1>
      <p className="lead">{topic.description}</p>
      <div className="row mb-2">
        <span className="chip chip--neutral">{cp.questions.length} questions</span>
        <span className="chip chip--neutral">Pass mark {cp.passMark}%</span>
        {cp.minutes && <span className="chip chip--neutral"><Icon name="clock" size={14} /> about {cp.minutes} min</span>}
        <span className="chip chip--good">Unlimited retakes</span>
        {prev && <span className="chip chip--neutral">Best so far: {prev.bestPercent}% · {prev.attempts} attempt{prev.attempts === 1 ? '' : 's'}</span>}
      </div>
      <div className="callout callout--info">
        <span className="callout__label">What is in this checkpoint</span>
        <ul className="mb-0">
          {topic.objectives.map((o, i) => (
            <li key={i}>{o}</li>
          ))}
        </ul>
      </div>
      <TutorLine
        tutorId={tutor.id}
        text={`Time to show what you know about ${topic.title}. Do your best, and remember: if you do not pass first time, I will help you with booster practice and you can retake it as often as you like. Mistakes help your brain grow.`}
        showCharacter
        characterSize={130}
        expression="happy"
      />
      <div className="row mt-2">
        <button type="button" className="btn btn--accent btn--lg" onClick={start}>
          {prev?.attempts ? 'Retake checkpoint' : 'Start checkpoint'} <Icon name="arrowRight" size={20} />
        </button>
        <Link to={backToPath} className="btn btn--ghost btn--lg">Not yet — back to path</Link>
      </div>
    </div>
  );
}
