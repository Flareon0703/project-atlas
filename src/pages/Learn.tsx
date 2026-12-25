import { Link } from 'react-router-dom';
import { useAtlas } from '../state/store';
import { buildCoursePath } from '../curriculum/progress';
import { getCourse, getDefaultSpecId, getSpec, getSubjectFor, isTopicLearnable } from '../curriculum/catalog';
import { BOARD_NAMES, getNation } from '../data/nations';
import { TutorFace } from '../components/characters/TutorCharacter';
import { ProgressBar } from '../components/ui/Bits';
import { Icon } from '../components/ui/Icon';
import './learn.css';

export function Learn() {
  const data = useAtlas();
  const profile = data.profile;
  if (!profile) return null;
  const nation = getNation(profile.nation);

  return (
    <div className="learn">
      <header className="page-head">
        <div>
          <p className="page-head__eyebrow">Learn</p>
          <h1>Your subjects</h1>
          <p>Each subject has its own learning path. Finish the lessons in a topic to unlock its checkpoint; pass the checkpoint to open the next topic. Completed lessons can always be revisited.</p>
        </div>
        <div className="row">
          <Link to="/onboarding?edit=1" className="btn btn--ghost"><Icon name="edit" size={17} /> Edit curriculum settings</Link>
          <Link to="/explore" className="btn btn--primary"><Icon name="globe" size={18} /> Explore all subjects</Link>
        </div>
      </header>

      <div className="notice mb-2">
        <strong>{nation.name} · {profile.yearLabel}</strong> — Your subjects are chosen from this stage. Catalogue status is shown honestly: <em>Ready</em> means complete lessons are open now; <em>Mapped</em> means the curriculum is mapped but lessons are still being written.
      </div>

      <div className="stack">
        {profile.subjects.map((choice) => {
          const course = getCourse(choice.courseId);
          if (!course) return null;
          const subject = getSubjectFor(course);
          const specId = choice.specId ?? getDefaultSpecId(course);
          const spec = getSpec(specId);
          const path = buildCoursePath(course, data.courses[course.id], specId);
          const readyTopics = course.topics.filter(isTopicLearnable).length;
          const mappedCount = course.topics.length - readyTopics;
          const next = path.next;
          const nextTopic = next ? path.topics.find((t) => t.topic.id === next.topicId) : undefined;
          const nextLesson = next && !next.checkpoint ? nextTopic?.lessons.find((l) => l.lesson.id === next.lessonId) : undefined;
          return (
            <article key={course.id} className="learn-card card" style={{ ['--sc' as string]: subject.color, ['--ss' as string]: subject.soft }}>
              <div className="learn-card__band">
                <TutorFace tutorId={course.tutorId} size={72} />
                <div className="grow">
                  <div className="row">
                    <span className="chip" style={{ background: subject.soft, color: subject.color }}>{subject.name}</span>
                    {course.qualification && <span className="chip chip--neutral">{course.qualification.toUpperCase()}</span>}
                    {readyTopics > 0 ? <span className="chip chip--good">Ready now</span> : <span className="chip chip--sun">Mapped · lessons in development</span>}
                  </div>
                  <h2 className="learn-card__title">{course.title}</h2>
                  <p className="small muted mb-0">{course.subtitle ?? course.description}</p>
                </div>
              </div>

              {spec && (
                <p className="learn-card__spec small">
                  <strong>{BOARD_NAMES[spec.board].name}</strong> · {spec.code} — {spec.title}
                  <span className="muted"> · {spec.version}{spec.assessment ? ` · ${spec.assessment}` : ''}</span>
                </p>
              )}

              {readyTopics > 0 ? (
                <div className="learn-card__body">
                  <div className="grow">
                    <div className="progress-label">
                      <span>{path.completedLessons} of {path.totalLessons} lessons complete · {path.topics.length} ready topic{path.topics.length === 1 ? '' : 's'}{mappedCount > 0 ? ` · ${mappedCount} more mapped` : ''}</span>
                      <span>{Math.round(path.percent * 100)}%</span>
                    </div>
                    <ProgressBar value={path.percent} label={`${course.title} progress`} />
                    {next ? (
                      <p className="small mt-1 mb-0">
                        <strong>Next up:</strong> {next.checkpoint ? `Checkpoint — ${nextTopic?.topic.title}` : `${nextTopic?.topic.title} · ${nextLesson?.lesson.title}`}
                      </p>
                    ) : (
                      <p className="small mt-1 mb-0"><strong>All published lessons complete.</strong> Use revision or wait for new topics — we never pad courses with filler.</p>
                    )}
                  </div>
                  <div className="learn-card__actions">
                    {next && (
                      <Link
                        to={next.checkpoint ? `/checkpoint/${course.id}/${next.topicId}` : `/learn/${course.id}/${next.topicId}/${next.lessonId}`}
                        className="btn btn--primary"
                      >
                        {next.checkpoint ? 'Take checkpoint' : path.completedLessons > 0 ? 'Continue' : 'Start learning'} <Icon name="arrowRight" size={18} />
                      </Link>
                    )}
                    <Link to={`/learn/course/${course.id}${specId ? `?spec=${encodeURIComponent(specId)}` : ''}`} className="btn btn--ghost">View subject path</Link>
                  </div>
                </div>
              ) : (
                <div className="learn-card__body">
                  <div className="grow">
                    <p className="small mb-1"><strong>{course.topics.length} topics</strong> are mapped against the curriculum with {course.topics.reduce((s, t) => s + t.objectives.length, 0)} learning objectives. Lessons are in development — they are not shown as complete yet.</p>
                    <p className="small muted mb-0">Mapped topics: {course.topics.slice(0, 4).map((t) => t.title).join(', ')}{course.topics.length > 4 ? ` and ${course.topics.length - 4} more` : ''}.</p>
                  </div>
                  <div className="learn-card__actions">
                    <Link to={`/learn/course/${course.id}${specId ? `?spec=${encodeURIComponent(specId)}` : ''}`} className="btn btn--ghost">See what is mapped</Link>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>

      <div className="card card--soft mt-2">
        <h2 className="card__title">Want to add another subject?</h2>
        <p className="mb-2">You can add or change subjects and exam boards at any time. Your existing progress is kept.</p>
        <div className="row">
          <Link to="/onboarding?edit=1" className="btn btn--primary">Edit curriculum settings</Link>
          <Link to="/explore" className="btn btn--ghost">Explore other nations and stages</Link>
        </div>
      </div>
    </div>
  );
}
