import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import type { MarkResult, Question, Response } from '../content/types';
import { buildCoursePath, canOpenLesson } from '../curriculum/progress';
import { findLesson, getDefaultSpecId, getSpec, getSubjectFor, getTutorFor, isLessonLearnable } from '../curriculum/catalog';
import { getStage } from '../data/nations';
import { useAtlas } from '../state/store';
import { finishLesson, recordQuestionOutcomes, saveLessonPage, type ActionOutcome } from '../state/actions';
import { lessonScoreRatio } from '../assessment/lessonScore';
import { BadgeMedal } from '../components/ui/BadgeMedal';
import { Explainer } from '../components/lesson/Explainer';
import { Blocks } from '../components/lesson/Blocks';
import { TutorLine } from '../components/lesson/TutorLine';
import { TutorPanel } from '../components/lesson/TutorPanel';
import { QuestionView } from '../components/lesson/QuestionView';
import { TutorCharacter } from '../components/characters/TutorCharacter';
import { Icon } from '../components/ui/Icon';
import { ProgressBar } from '../components/ui/Bits';
import { speechEngine } from '../speech/engine';
import './lesson-player.css';

interface Graded { question: Question; response: Response; result: MarkResult }

/**
 * Keyed wrapper: moving to another lesson remounts the player so page position, graded answers
 * and the completion screen never leak from the previous lesson.
 */
export function LessonPlayer() {
  const { courseId = '', topicId = '', lessonId = '' } = useParams();
  return <LessonPlayerInner key={`${courseId}/${topicId}/${lessonId}`} />;
}

function LessonPlayerInner() {
  const { courseId = '', topicId = '', lessonId = '' } = useParams();
  const data = useAtlas();
  const found = findLesson(courseId, lessonId, topicId);
  const lesson = found?.lesson;
  const topic = found?.topic;
  const course = found?.course;
  const specId = useMemo(() => {
    const chosen = data.profile?.subjects.find((s) => s.courseId === courseId)?.specId;
    if (chosen) return chosen;
    return course ? getDefaultSpecId(course) : undefined;
  }, [data.profile, courseId, course]);

  const path = useMemo(() => (course ? buildCoursePath(course, data.courses[courseId], specId) : undefined), [course, data.courses, courseId, specId]);
  const learnable = lesson ? isLessonLearnable(lesson) : false;
  const allowed = Boolean(course && lesson && learnable && path && canOpenLesson(path, topicId, lessonId));
  const savedPage = data.courses[courseId]?.topics[topicId]?.lessons?.[lessonId]?.pageIndex ?? 0;
  void savedPage;

  const [pageIndex, setPageIndex] = useState(0);
  const [graded, setGraded] = useState<Record<string, Graded>>({});
  const [outcome, setOutcome] = useState<ActionOutcome | null>(null);
  const [scoreText, setScoreText] = useState('');
  const started = useRef(false);

  // Start from the saved page for in-progress lessons.
  useEffect(() => {
    if (!started.current && lesson && allowed) {
      started.current = true;
      const lp = data.courses[courseId]?.topics[topicId]?.lessons?.[lessonId];
      if (lp && lp.status === 'in-progress') {
        const p = Math.max(0, Math.min(lesson.pages.length - 1, lp.pageIndex));
        setPageIndex(p);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lesson, allowed]);

  const pageCount = lesson?.pages.length ?? 0;
  const page = lesson?.pages[Math.min(pageIndex, Math.max(0, pageCount - 1))];

  useEffect(() => {
    if (!allowed || !lesson || !page) return;
    if (pageIndex >= pageCount) return;
    saveLessonPage(courseId, topicId, lesson.id, pageIndex);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allowed, pageIndex, lesson?.id]);

  useEffect(() => () => { speechEngine.stop(); }, []);

  if (!course || !topic || !lesson) {
    return (
      <div className="card">
        <h1>Lesson not found</h1>
        <p>This lesson does not exist in the Atlas catalogue.</p>
        <Link to="/learn" className="btn btn--primary">Back to Learn</Link>
      </div>
    );
  }

  const tutor = getTutorFor(course, topic, lesson);
  const backToPath = `/learn/course/${course.id}${specId ? `?spec=${encodeURIComponent(specId)}` : ''}`;

  if (!learnable) {
    return (
      <div className="card">
        <StatusPill />
        <h1>This lesson is not ready yet</h1>
        <p>The lesson “{lesson.title}” is still in development or needs updating. Atlas never shows unfinished work as a complete lesson.</p>
        <Link to={backToPath} className="btn btn--primary">Back to the learning path</Link>
      </div>
    );
  }

  if (!allowed) {
    return (
      <div className="card">
        <h1>This step is locked for now</h1>
        <p>Finish the earlier lessons in this topic first. You can always revisit completed lessons.</p>
        <Link to={backToPath} className="btn btn--primary">Back to the learning path</Link>
      </div>
    );
  }

  if (!page) return null;

  const subject = getSubjectFor(course);
  const stage = getStage(course.stageId);
  const pageQuestions = page.questions ?? [];
  const isLast = pageIndex >= pageCount - 1;
  const lessonQuestionIds = lesson.pages.flatMap((p) => (p.questions ?? []).map((q) => q.id));
  const unansweredIds = lessonQuestionIds.filter((id) => !graded[id]);
  const allQuestionsAnswered = unansweredIds.length === 0;
  const pageAnswered = pageQuestions.every((q) => Boolean(graded[q.id]));
  const firstUnansweredPage = unansweredIds.length === 0
    ? -1
    : lesson.pages.findIndex((p) => (p.questions ?? []).some((q) => unansweredIds.includes(q.id)));

  const onGraded = (q: Question, result: MarkResult, response: Response) => {
    setGraded((prev) => {
      if (prev[q.id]) return prev; // count each question once per attempt
      return { ...prev, [q.id]: { question: q, response, result } };
    });
    recordQuestionOutcomes([{ question: q, correct: result.correct }], { courseId: course.id, topicId: topic.id, lessonId: lesson.id });
  };

  const finish = () => {
    const list = Object.values(graded).filter((g) => lesson.pages.some((p) => (p.questions ?? []).some((q) => q.id === g.question.id)));
    const awarded = list.reduce((s, g) => s + g.result.awarded, 0);
    const max = list.reduce((s, g) => s + g.result.max, 0);
    const totalLessonQuestions = lesson.pages.reduce((s, p) => s + (p.questions?.length ?? 0), 0);
    const ratio = lessonScoreRatio({ answered: list.length, totalQuestions: totalLessonQuestions, awarded, max });
    const res = finishLesson({ courseId: course.id, topicId: topic.id, lesson, topic, course, scoreRatio: ratio });
    setOutcome(res);
    setScoreText(totalLessonQuestions > 0 ? `${Math.round(ratio * 100)}% on the lesson questions` : 'Explored every page');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (outcome) {
    const freshPath = buildCoursePath(course, data.courses[course.id], specId);
    const topicNode = freshPath.topics.find((t) => t.topic.id === topic.id);
    const nextIsCheckpoint = Boolean(topicNode?.checkpointUnlocked && !topicNode?.checkpointPassed);
    const nextLesson = freshPath.next && !freshPath.next.checkpoint ? freshPath.next : undefined;
    return (
      <div className="lesson-complete">
        <div className="lesson-complete__art">
          <TutorCharacter tutor={tutor} size={190} expression="celebration" />
        </div>
        <div className="lesson-complete__body">
          <p className="page-head__eyebrow">Lesson complete</p>
          <h1>{lesson.title}</h1>
          <p className="lesson-complete__score">{scoreText}</p>
          <div className="row">
            {outcome.xpGained > 0 ? <span className="chip chip--sun">+{outcome.xpGained} XP</span> : <span className="chip chip--neutral">Revisit · no extra XP</span>}
            <span className="chip chip--good">Level {outcome.level}</span>
            {outcome.leveledUp && <span className="chip chip--lilac">Level up!</span>}
            {outcome.challengeCompleted && <span className="chip chip--sun">Daily challenge complete · +20 XP</span>}
          </div>
          <p className="mt-2">
            <strong>{tutor.name} says:</strong> {nextIsCheckpoint ? 'You have finished every lesson in this topic. The checkpoint is unlocked — show what you know when you are ready.' : 'Great work. Small steps add up to huge knowledge.'}
          </p>
          {outcome.newAchievements.length > 0 && (
            <div className="lesson-complete__badges">
              {outcome.newAchievements.map((a) => (
                <div key={a.id} className="lesson-complete__badge">
                  <BadgeMedal achievement={a} earned size={54} />
                  <div>
                    <strong>{a.title}</strong>
                    <div className="small muted">{a.description}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
          <div className="row lesson-complete__actions">
            {nextIsCheckpoint && (
              <Link to={`/checkpoint/${course.id}/${topic.id}`} className="btn btn--primary btn--lg">
                Go to checkpoint <Icon name="arrowRight" size={20} />
              </Link>
            )}
            {nextLesson && (
              <Link to={`/learn/${course.id}/${nextLesson.topicId}/${nextLesson.lessonId}`} className="btn btn--primary btn--lg">
                Next lesson <Icon name="arrowRight" size={20} />
              </Link>
            )}
            <Link to={backToPath} className={`btn ${nextIsCheckpoint || nextLesson ? 'btn--ghost' : 'btn--primary'} btn--lg`}>Back to subject path</Link>
          </div>
          <p className="small muted mt-2">Flashcards from this lesson were added to your Revision Centre with Quill.</p>
        </div>
      </div>
    );
  }

  const tutorExpression = page.kind === 'recap' ? 'happy' : page.kind === 'quiz' ? 'explaining' : page.kind === 'example' ? 'explaining' : 'idle';

  return (
    <div className="lesson-player">
      <header className="lesson-top">
        <Link to={backToPath} className="btn btn--ghost btn--small">
          <Icon name="arrowLeft" size={16} /> {subject.name}
        </Link>
        <div className="lesson-top__title">
          <span className="chip" style={{ background: subject.soft, color: subject.color }}>{topic.title}</span>
          <h1>{lesson.title}</h1>
          <p className="small muted mb-0">{lesson.objective}</p>
        </div>
        <div className="lesson-top__meta">
          <span className="chip chip--neutral">Page {pageIndex + 1} of {pageCount}</span>
          <span className="chip chip--neutral"><Icon name="clock" size={14} /> {lesson.minutes} min</span>
        </div>
      </header>

      <div className="lesson-progress">
        <ProgressBar value={(pageIndex + 1) / pageCount} label="Lesson progress" tone={page.kind === 'quiz' ? 'sun' : 'blue'} />
      </div>

      <article className="lesson-card" aria-label={`${lesson.title}: ${page.title}`}>
        <p className="lesson-card__kind">
          {page.kind === 'teach' && 'Learn'}
          {page.kind === 'example' && 'Worked example'}
          {page.kind === 'practice' && 'Guided practice'}
          {page.kind === 'quiz' && 'Knowledge check'}
          {page.kind === 'recap' && 'Recap'}
        </p>

        {page.tutorLine && (
          <TutorLine
            tutorId={tutor.id}
            text={page.tutorLine}
            showCharacter
            characterSize={120}
            expression={tutorExpression}
            label={page.kind === 'recap' ? 'Recap' : page.kind === 'quiz' ? 'Your turn' : undefined}
          />
        )}

        <h2 className="lesson-card__heading">{page.title}</h2>

        {pageIndex === 0 && lesson.videoNote && (
          <div className="callout callout--info">
            <span className="callout__label">About the video</span>
            <p>{lesson.videoNote}</p>
          </div>
        )}

        {pageIndex === 0 && lesson.explainer && <Explainer explainer={lesson.explainer} tutorId={tutor.id} />}

        <Blocks blocks={page.blocks} />

        {pageQuestions.length > 0 && (
          <div className="lesson-questions">
            {pageQuestions.map((q, i) => (
              <QuestionView
                key={q.id}
                question={q}
                index={i}
                total={pageQuestions.length}
                onGraded={(result, response) => onGraded(q, result, response)}
              />
            ))}
          </div>
        )}

        {page.kind === 'recap' && (
          <div className="lesson-recap">
            {(lesson.vocabulary ?? lesson.vocab ?? []).length > 0 && (
              <section>
                <h3>Words to remember</h3>
                <dl className="vocab-grid">
                  {(lesson.vocabulary ?? lesson.vocab ?? []).map((v, i) => (
                    <div key={i} className="vocab-card">
                      <dt>{v.term}</dt>
                      <dd>{v.meaning}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}
            {(lesson.flashcards ?? []).length > 0 && (
              <section className="callout callout--info">
                <span className="callout__label">Revision deck updated</span>
                <p className="mb-1">{lesson.flashcards?.length} flashcard{lesson.flashcards?.length === 1 ? '' : 's'} from this lesson will appear in your Revision Centre with Quill:</p>
                <ul className="lesson-recap__cards">
                  {lesson.flashcards?.map((c, i) => (
                    <li key={i}>{c.front}</li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        )}
      </article>

      <nav className="lesson-nav" aria-label="Lesson pages">
        <button type="button" className="btn btn--ghost" disabled={pageIndex === 0} onClick={() => setPageIndex((i) => Math.max(0, i - 1))}>
          <Icon name="arrowLeft" size={18} /> Previous
        </button>
        <span className="lesson-nav__count">Page {pageIndex + 1} of {pageCount}</span>
        {isLast ? (
          <button type="button" className="btn btn--accent btn--lg" disabled={!allQuestionsAnswered} onClick={finish}>
            Finish lesson <Icon name="check" size={20} />
          </button>
        ) : (
          <button type="button" className="btn btn--primary" onClick={() => setPageIndex((i) => Math.min(pageCount - 1, i + 1))}>
            Next <Icon name="arrowRight" size={18} />
          </button>
        )}
      </nav>

      {isLast && !allQuestionsAnswered && (
        <p className="lesson-autosave small muted" role="status">
          Answer every question in this lesson to finish.{' '}
          {pageAnswered && firstUnansweredPage >= 0 ? (
            <button type="button" className="btn btn--ghost btn--small" onClick={() => setPageIndex(firstUnansweredPage)}>
              Go to page {firstUnansweredPage + 1} <Icon name="arrowRight" size={14} />
            </button>
          ) : (
            'Answer the questions on this page first.'
          )}
        </p>
      )}

      <p className="lesson-autosave small muted"><Icon name="check" size={14} /> Your page is saved automatically on this device.</p>

      <TutorPanel
        tutorId={tutor.id}
        buttonLabel={`Ask ${tutor.name}`}
        context={{
          courseId: course.id,
          course,
          topic,
          lesson,
          question: pageQuestions[0],
          subjectName: subject.name,
          stageLabel: stage?.label,
          specLabel: getSpec(specId)?.title,
        }}
      />
    </div>
  );
}

function StatusPill() {
  return <span className="chip chip--sun">In development</span>;
}
