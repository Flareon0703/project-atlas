import { useMemo } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { useAtlas } from '../state/store';
import { updateProfile } from '../state/actions';
import { buildCoursePath } from '../curriculum/progress';
import { getCourse, getDefaultSpecId, getSpec, getSpecsForCourse, getSubjectFor, getUpcomingTopics, isTopicLearnable } from '../curriculum/catalog';
import { BOARD_NAMES, getStage } from '../data/nations';
import { getTutor } from '../data/tutors';
import { TutorLine } from '../components/lesson/TutorLine';
import { ProgressBar, StatusChip } from '../components/ui/Bits';
import { Icon } from '../components/ui/Icon';
import { formatDate } from '../lib/dates';
import type { LessonState } from '../curriculum/progress';
import './path.css';

export function SubjectPath() {
  const { courseId = '' } = useParams();
  const [search, setSearch] = useSearchParams();
  const data = useAtlas();
  const course = getCourse(courseId);
  const hasProfile = Boolean(data.profile);

  const specs = course ? getSpecsForCourse(course.id) : [];
  const profileChoice = data.profile?.subjects.find((s) => s.courseId === courseId);
  const querySpec = search.get('spec') ?? undefined;
  const specId = useMemo(() => {
    if (!course) return undefined;
    const wanted = querySpec ?? profileChoice?.specId;
    if (wanted && course.specs?.includes(wanted)) return wanted;
    return getDefaultSpecId(course);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [course, querySpec, profileChoice?.specId]);
  const spec = getSpec(specId);
  const topicPath = useMemo(() => (course ? buildCoursePath(course, data.courses[course.id], specId) : undefined), [course, data.courses, specId]);

  if (!course || !topicPath) {
    return (
      <div className="card">
        <h1>Course not found</h1>
        <p>That course is not in the Atlas catalogue.</p>
        <Link to="/learn" className="btn btn--primary">Back to Learn</Link>
      </div>
    );
  }

  const subject = getSubjectFor(course);
  const tutor = getTutor(course.tutorId);
  const stage = getStage(course.stageId);
  const upcoming = getUpcomingTopics(course).filter((t) => {
    if (!specId || !course.specs || course.specs.length === 0) return true;
    if (t.specRefs && Object.keys(t.specRefs).length > 0) return Boolean(t.specRefs[specId]);
    return true;
  });
  const pathTopicIds = new Set(topicPath.topics.map((t) => t.topic.id));
  const otherMapped = course.topics.filter((t) => !isTopicLearnable(t) && !pathTopicIds.has(t.id) && !upcoming.includes(t));

  const chooseSpec = (nextSpec: string) => {
    setSearch({ spec: nextSpec }, { replace: true });
    if (data.profile && profileChoice) {
      updateProfile({
        subjects: data.profile.subjects.map((s) => (s.courseId === course.id ? { ...s, specId: nextSpec } : s)),
      });
    }
  };

  const next = topicPath.next;
  const nextHref = next
    ? next.checkpoint
      ? `/checkpoint/${course.id}/${next.topicId}`
      : `/learn/${course.id}/${next.topicId}/${next.lessonId}`
    : undefined;
  const hasReady = topicPath.topics.length > 0;
  const taviIntro = hasReady
    ? `This is your path for ${course.title}. ${tutor.name} is your tutor here. Finish each lesson in a topic, then pass its checkpoint to unlock the next topic.${next ? ' Your next step is ready whenever you are.' : ' You have completed everything published so far — well done.'}`
    : `The curriculum for ${course.title} is mapped, but the lessons are still being written. Nothing here is shown as finished until it is genuinely ready to teach.`;

  return (
    <div className="path-page" style={{ ['--sc' as string]: subject.color, ['--ss' as string]: subject.soft }}>
      <div className="path-head">
        <div className="row row--between mb-2">
          <Link to={hasProfile ? '/learn' : '/explore'} className="btn btn--ghost btn--small">
            <Icon name="arrowLeft" size={16} /> {hasProfile ? 'All subjects' : 'Explore'}
          </Link>
          {stage && <span className="chip chip--neutral">{stage.label} · {stage.years}</span>}
        </div>
        <div className="path-head__main">
          <div className="path-head__art">
            <TutorLine tutorId={tutor.id} text={taviIntro} showCharacter={false} label={`${tutor.name} · ${tutor.role}`} />
          </div>
        </div>
        <h1>{course.title}</h1>
        <p className="path-head__sub">{course.subtitle ?? subject.name}</p>
        <div className="row">
          {course.qualification && <span className="chip" style={{ background: subject.soft, color: subject.color }}>{course.qualification.toUpperCase()}</span>}
          <StatusChip status={course.status} />
          {course.yearHint && <span className="chip chip--neutral">{course.yearHint}</span>}
          {tutor && <span className="chip chip--neutral">Tutor: {tutor.name} the {tutor.species}</span>}
        </div>
      </div>

      {specs.length > 0 && (
        <section className="card card--tight path-spec" aria-label="Examination specification">
          <label className="field mb-0">
            <span className="field__label">Exam board and specification</span>
            <select className="select" value={specId ?? ''} onChange={(e) => chooseSpec(e.target.value)}>
              {specs.map((s) => (
                <option key={s.id} value={s.id}>
                  {BOARD_NAMES[s.board].name} · {s.code} — {s.title}
                </option>
              ))}
            </select>
          </label>
          {spec && (
            <p className="small muted mt-1 mb-0">
              {spec.version}{spec.assessment ? ` · ${spec.assessment}` : ''} · reviewed {formatDate(spec.lastReviewed)}.{' '}
              {spec.notes && <span>{spec.notes} </span>}
              Your choice is saved to your profile and can be changed at any time.
            </p>
          )}
        </section>
      )}

      {hasReady && (
        <section className="path-summary card card--tight">
          <div className="grow">
            <div className="progress-label">
              <span>{topicPath.completedLessons} of {topicPath.totalLessons} lessons complete across {topicPath.topics.length} ready topic{topicPath.topics.length === 1 ? '' : 's'}</span>
              <span>{Math.round(topicPath.percent * 100)}%</span>
            </div>
            <ProgressBar value={topicPath.percent} label="Course progress" />
          </div>
          {nextHref && (
            <Link to={nextHref} className="btn btn--primary">
              {next?.checkpoint ? 'Open checkpoint' : topicPath.completedLessons > 0 ? 'Continue' : 'Start first lesson'} <Icon name="arrowRight" size={18} />
            </Link>
          )}
        </section>
      )}

      {!hasReady && (
        <div className="callout callout--info">
          <span className="callout__label">In development</span>
          <p>No lessons are published for this course yet. The topics below are mapped to the official curriculum or specification. They show what will be taught — not finished lessons.</p>
        </div>
      )}

      {hasReady && (
        <ol className="path-list">
          {topicPath.topics.map((node) => {
            const t = node.topic;
            const cp = t.checkpoint;
            const checkpointFailed = Boolean(data.courses[course.id]?.topics[t.id]?.checkpoint && !node.checkpointPassed && node.checkpointUnlocked);
            return (
              <li key={t.id} className={`path-topic${node.unlocked ? '' : ' path-topic--locked'}`}>
                <header className="path-topic__head">
                  <span className="path-topic__num" aria-hidden="true">{node.index + 1}</span>
                  <div className="grow">
                    <div className="row">
                      <h2 className="mb-0">{t.title}</h2>
                      {!node.unlocked && <span className="chip chip--neutral"><Icon name="lock" size={13} /> Locked</span>}
                      {node.unlocked && node.checkpointPassed && <span className="chip chip--good"><Icon name="check" size={13} /> Passed</span>}
                      {node.unlocked && !node.checkpointPassed && <span className="chip chip--sun">In progress</span>}
                    </div>
                    <p className="small muted mb-1">{t.strand} · {node.completedLessons}/{node.totalLessons} lessons{node.totalLessons > 0 ? ` · ${t.objectives.length} learning objectives` : ''}</p>
                    <p className="small mb-0">{t.description}</p>
                  </div>
                </header>

                {node.lessons.filter((l) => l.lesson && l.state !== undefined).map((ln) => {
                  const state: LessonState = ln.state;
                  const label =
                    state === 'completed' ? 'Completed · revisit' :
                    state === 'in-progress' ? 'In progress' :
                    state === 'available' ? 'Ready' : 'Locked';
                  const href = `/learn/${course.id}/${t.id}/${ln.lesson.id}`;
                  const circle = (
                    <span className={`node-circle node-circle--${state}`} aria-hidden="true">
                      {state === 'completed' ? <Icon name="check" size={20} /> : state === 'locked' ? <Icon name="lock" size={18} /> : state === 'in-progress' ? <Icon name="play" size={18} /> : <span>{ln.index + 1}</span>}
                    </span>
                  );
                  return (
                    <div key={ln.lesson.id} className="path-row">
                      <span className="path-connector" aria-hidden="true" />
                      {state === 'locked' ? (
                        <div className="path-node path-node--locked" aria-disabled="true" title="Finish the earlier lessons to unlock this step">
                          {circle}
                          <span className="path-node__text">
                            <strong>{ln.lesson.title}</strong>
                            <span className="small muted">{ln.lesson.objective}</span>
                            <span className="tiny muted">{label}</span>
                          </span>
                        </div>
                      ) : (
                        <Link to={href} className={`path-node path-node--${state}`}>
                          {circle}
                          <span className="path-node__text">
                            <strong>{ln.lesson.title}</strong>
                            <span className="small muted">{ln.lesson.objective}</span>
                            <span className="tiny muted">{ln.lesson.minutes} min · {label}</span>
                          </span>
                          <Icon name="arrowRight" size={18} />
                        </Link>
                      )}
                    </div>
                  );
                })}

                {cp && (
                  <div className="path-row path-row--checkpoint">
                    <span className="path-connector" aria-hidden="true" />
                    {node.checkpointUnlocked ? (
                      <Link to={`/checkpoint/${course.id}/${t.id}`} className={`path-node path-node--checkpoint${node.checkpointPassed ? ' path-node--done' : ''}`}>
                        <span className={`node-circle node-circle--checkpoint${node.checkpointPassed ? ' node-circle--completed' : ''}`} aria-hidden="true">
                          {node.checkpointPassed ? <Icon name="check" size={20} /> : <Icon name="medal" size={20} />}
                        </span>
                        <span className="path-node__text">
                          <strong>{cp.title}</strong>
                          <span className="small muted">{cp.questions.length} questions · pass mark {cp.passMark}%{cp.minutes ? ` · about ${cp.minutes} min` : ''}</span>
                          <span className="tiny muted">{node.checkpointPassed ? 'Passed · retake any time to practise' : 'Unlocked — ready when you are'}</span>
                        </span>
                        <Icon name="arrowRight" size={18} />
                      </Link>
                    ) : (
                      <div className="path-node path-node--locked" aria-disabled="true">
                        <span className="node-circle node-circle--locked" aria-hidden="true"><Icon name="lock" size={18} /></span>
                        <span className="path-node__text">
                          <strong>{cp.title}</strong>
                          <span className="small muted">Unlocks when every lesson in this topic is complete · pass mark {cp.passMark}%</span>
                        </span>
                      </div>
                    )}
                  </div>
                )}

                {checkpointFailed && (t.booster?.length ?? 0) > 0 && (
                  <div className="notice notice--good path-booster">
                    <strong>Want to feel ready first?</strong> Try the short booster practice for {t.title}. It is not a punishment — it is a stepping stone. <Link to={`/booster/${course.id}/${t.id}`} className="btn btn--small btn--good" style={{ marginLeft: 8 }}>Booster practice</Link>
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      )}

      {(upcoming.length > 0 || otherMapped.length > 0) && (
        <section className="path-upcoming">
          <h2>Mapped for this course · lessons in development</h2>
          <p className="muted small">These topics are mapped to the curriculum or specification but their lessons are not finished. They are listed for honest coverage only and cannot be opened as lessons.</p>
          <div className="grid grid--auto">
            {[...upcoming, ...otherMapped].map((t) => (
              <article key={t.id} className="mapped-card">
                <div className="row row--between">
                  <span className="chip chip--sun">In development</span>
                  <StatusChip status={t.status} short />
                </div>
                <h3>{t.title}</h3>
                <p className="tiny muted mb-1">{t.strand}{t.yearHint ? ` · ${t.yearHint}` : ''}</p>
                <ul className="mapped-card__obj">
                  {t.objectives.map((o, i) => (
                    <li key={i}>{o}</li>
                  ))}
                </ul>
                {t.prerequisites && t.prerequisites.length > 0 && <p className="tiny muted mb-0">Prerequisites: {t.prerequisites.join(', ')}</p>}
              </article>
            ))}
          </div>
        </section>
      )}

      {!hasProfile && (
        <div className="card path-cta">
          <h2 className="card__title">Learning without a plan yet?</h2>
          <p className="mb-2">You are in Explore Mode: you can browse and try lessons freely. Create a free local plan to save progress, unlock checkpoints and get revision suggestions from Quill.</p>
          <Link to="/onboarding" className="btn btn--primary btn--lg">Create my plan — it’s free</Link>
        </div>
      )}

      <footer className="path-foot small muted">
        <p className="mb-1"><strong>Reviewed:</strong> {formatDate(course.lastReviewed)} · <strong>Status:</strong> <StatusChip status={course.status} /></p>
        {course.sources && course.sources.length > 0 && (
          <p className="mb-0">
            <strong>Sources:</strong>{' '}
            {course.sources.map((src, i) => (
              <span key={src}>
                {i > 0 && ' · '}
                <a href={src} target="_blank" rel="noreferrer noopener">{src.replace(/^https?:\/\//, '').replace(/\/$/, '')}</a>
              </span>
            ))}
          </p>
        )}
      </footer>
    </div>
  );
}
