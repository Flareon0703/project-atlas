import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useAtlas } from '../state/store';
import { buildCoursePath } from '../curriculum/progress';
import { getCourse, getDefaultSpecId, getSubjectFor, isTopicLearnable } from '../curriculum/catalog';
import { buildRevisionPlan, getActiveCourses } from '../revision/planner';
import { challengeStateFor, displayStreak, getDailyChallenge, levelInfo } from '../gamification/xp';
import { ACHIEVEMENTS, countEarned } from '../gamification/achievements';
import { dayKey, formatRelativeDay } from '../lib/dates';
import { TutorCharacter, TutorFace } from '../components/characters/TutorCharacter';
import { TutorLine } from '../components/lesson/TutorLine';
import { BadgeMedal } from '../components/ui/BadgeMedal';
import { ProgressBar, StatTile } from '../components/ui/Bits';
import { Icon } from '../components/ui/Icon';
import './home.css';

export function Home() {
  const data = useAtlas();
  const profile = data.profile;
  const activeCourses = useMemo(() => getActiveCourses(data), [data]);
  const plan = useMemo(() => buildRevisionPlan(data), [data]);
  const lvl = levelInfo(data.xp);
  const streak = displayStreak(data.streak, dayKey());
  const challenge = getDailyChallenge();
  const chState = challengeStateFor(data, challenge);
  const earnedCount = countEarned(data);
  const recentBadges = ACHIEVEMENTS.filter((a) => data.achievements[a.id]).slice(-3).reverse();

  const paths = activeCourses.map((course) => {
    const specId = profile?.subjects.find((s) => s.courseId === course.id)?.specId ?? getDefaultSpecId(course);
    return { course, specId, path: buildCoursePath(course, data.courses[course.id], specId) };
  });

  const withNext = paths.filter((p) => p.path.next);
  const last = data.courses && profile ? Object.entries(data.courses).find(([, cp]) => cp.lastLesson) : undefined;
  const continueItem =
    withNext.find((p) => last && p.course.id === last[0]) ?? withNext[0] ?? paths[0];

  const firstActivity = data.activity.length === 0;
  const dueToday = plan.dueCount;
  const taviText = firstActivity
    ? `Welcome${profile?.yearLabel ? `, ${profile.yearLabel} learner` : ''}! I’m Tavi. Your first lesson is ready — open it and take one small step.`
    : continueItem?.path.next
      ? `Welcome back! ${streak > 0 ? `You’re on a ${streak}-day learning streak. ` : ''}Let’s pick up where you left off: ${continueItem.course.title}.`
      : `Welcome back! You’ve finished every lesson currently published for your subjects. Try a quick quiz or revise with Quill while new lessons are being written.`;

  let continueTo: string;
  let continueLabel: string;
  if (continueItem?.path.next) {
    const n = continueItem.path.next;
    continueTo = n.checkpoint ? `/checkpoint/${continueItem.course.id}/${n.topicId}` : `/learn/${continueItem.course.id}/${n.topicId}/${n.lessonId}`;
    continueLabel = n.checkpoint ? 'Take the topic checkpoint' : 'Continue learning';
  } else {
    continueTo = '/revision';
    continueLabel = 'Revise with Quill';
  }

  return (
    <div className="home">
      <section className="home-hero">
        <div className="home-hero__copy">
          <p className="page-head__eyebrow">Home</p>
          <h1>{firstActivity ? 'Let’s get started' : 'Ready for your next small step?'}</h1>
          <p className="home-hero__lead">
            {profile?.yearLabel} · {profile?.subjects.length ?? 0} subject{(profile?.subjects.length ?? 0) === 1 ? '' : 's'} · daily goal {profile?.dailyGoalMinutes} min
          </p>
          <div className="home-hero__actions">
            <Link to={continueTo} className="btn btn--primary btn--lg">
              {continueLabel} <Icon name="arrowRight" size={20} />
            </Link>
            <Link to="/revision" className="btn btn--ghost btn--lg">Revision Centre</Link>
          </div>
        </div>
        <div className="home-hero__art">
          <TutorCharacter tutorId="tavi" size={190} expression={firstActivity ? 'happy' : 'excited'} />
        </div>
      </section>

      <TutorLine tutorId="tavi" text={taviText} showCharacter={false} label="Tavi · Your Atlas guide" />

      <div className="grid grid--4 home-stats">
        <StatTile icon="star" label={`Level ${lvl.level} · ${lvl.title}`} value={`${data.xp} XP`} tone="blue" />
        <StatTile icon="flame" label="Current streak" value={`${streak} day${streak === 1 ? '' : 's'}`} tone="sun" />
        <StatTile icon="revision" label="Cards due today" value={dueToday} tone="mint" />
        <StatTile icon="medal" label="Badges earned" value={`${earnedCount}/${ACHIEVEMENTS.length}`} tone="lilac" />
      </div>

      <div className="home-grid">
        <div className="stack">
          <section className="card">
            <div className="card__head">
              <h2 className="card__title"><Icon name="learn" size={22} /> Continue learning</h2>
              <Link to="/learn" className="small">All subjects</Link>
            </div>
            {continueItem ? (
              <div className="continue-card">
                <TutorFace tutorId={continueItem.course.tutorId} size={64} />
                <div className="grow">
                  <div className="tiny muted">{getSubjectFor(continueItem.course).name}</div>
                  <h3 className="mb-1">{continueItem.course.title}</h3>
                  <div className="progress-label">
                    <span>{continueItem.path.completedLessons} of {continueItem.path.totalLessons} lessons complete</span>
                    <span>{Math.round(continueItem.path.percent * 100)}%</span>
                  </div>
                  <ProgressBar value={continueItem.path.percent} label={`${continueItem.course.title} progress`} />
                  {continueItem.path.next && (
                    <p className="small muted mt-1 mb-0">
                      Next: {continueItem.path.next.checkpoint ? 'Topic checkpoint' : continueItem.path.topics.find((t) => t.topic.id === continueItem.path.next?.topicId)?.lessons.find((l) => l.lesson.id === continueItem.path.next?.lessonId)?.lesson.title}
                    </p>
                  )}
                </div>
                <Link to={continueTo} className="btn btn--primary">{continueLabel}</Link>
              </div>
            ) : (
              <p className="mb-0">No published lessons in your subjects yet. <Link to="/explore">Explore the catalogue</Link> or <Link to="/onboarding?edit=1">add another subject</Link>.</p>
            )}
          </section>

          <section className="card">
            <div className="card__head">
              <h2 className="card__title"><Icon name="star" size={22} /> Your subjects</h2>
              <Link to="/onboarding?edit=1" className="small">Edit subjects</Link>
            </div>
            <div className="grid grid--2">
              {(profile?.subjects ?? []).map((s) => {
                const course = getCourse(s.courseId);
                if (!course) return null;
                const subject = getSubjectFor(course);
                const specId = s.specId ?? getDefaultSpecId(course);
                const path = buildCoursePath(course, data.courses[course.id], specId);
                const ready = course.topics.filter(isTopicLearnable).length;
                return (
                  <Link key={s.courseId} to={`/learn/course/${course.id}${specId ? `?spec=${encodeURIComponent(specId)}` : ''}`} className="subject-tile" style={{ ['--tile' as string]: subject.soft }}>
                    <div className="row">
                      <TutorFace tutorId={course.tutorId} size={46} />
                      <div className="grow">
                        <strong>{subject.name}</strong>
                        <div className="tiny muted">{course.title}</div>
                      </div>
                    </div>
                    {ready > 0 ? (
                      <>
                        <ProgressBar value={path.percent} label={`${subject.name} progress`} tone="blue" size="sm" />
                        <div className="row row--between small">
                          <span className="muted">{path.completedLessons}/{path.totalLessons} lessons</span>
                          <span className="chip chip--good">Ready</span>
                        </div>
                      </>
                    ) : (
                      <div className="row row--between small">
                        <span className="muted">{course.topics.length} topics mapped</span>
                        <span className="chip chip--sun">In development</span>
                      </div>
                    )}
                  </Link>
                );
              })}
            </div>
          </section>

          <section className="card">
            <div className="card__head">
              <h2 className="card__title"><Icon name="clock" size={22} /> Recent activity</h2>
              <Link to="/profile" className="small">Profile</Link>
            </div>
            {data.activity.length === 0 ? (
              <p className="muted mb-0">Nothing yet. Finish a lesson and your activity will show here.</p>
            ) : (
              <ul className="activity-list">
                {data.activity.slice(0, 6).map((a, i) => (
                  <li key={`${a.at}-${i}`}>
                    <span className="activity-list__dot" aria-hidden="true" />
                    <span className="grow">{a.text}</span>
                    {typeof a.xp === 'number' && a.xp > 0 && <span className="chip chip--sun">+{a.xp} XP</span>}
                    <span className="tiny muted activity-list__when">{formatRelativeDay(a.at)}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>

        <aside className="stack">
          <section className="card home-challenge">
            <div className="card__head">
              <h2 className="card__title"><Icon name="flame" size={22} /> Today’s challenge</h2>
              <span className="chip chip--neutral">Optional</span>
            </div>
            <p className="mb-1"><strong>{challenge.title}</strong></p>
            <div className="progress-label">
              <span>{chState.done ? 'Done — lovely work!' : `${chState.progress} of ${chState.target} complete`}</span>
              <span>+{challenge.xp} XP</span>
            </div>
            <ProgressBar value={chState.progress / challenge.target} tone="sun" label="Daily challenge progress" />
            <p className="tiny muted mt-1 mb-0">No pressure: challenges are optional and never expire into punishments.</p>
          </section>

          <section className="card home-quill" style={{ background: '#E8FAF8' }}>
            <div className="row row--top">
              <TutorFace tutorId="quill" size={54} />
              <div className="grow">
                <h2 className="card__title mb-1"><Icon name="revision" size={20} /> Quill’s revision tip</h2>
                <p className="small mb-2">
                  {plan.recommendations[0]?.detail ?? 'Finish a lesson to unlock revision recommendations.'}
                </p>
                {plan.recommendations[0] && (
                  <div className="small mb-2"><strong>{plan.recommendations[0].title}</strong></div>
                )}
                <Link to="/revision" className="btn btn--small btn--primary">Open Revision Centre</Link>
              </div>
            </div>
          </section>

          <section className="card">
            <div className="card__head">
              <h2 className="card__title"><Icon name="medal" size={22} /> Achievements</h2>
              <Link to="/achievements" className="small">See all</Link>
            </div>
            {recentBadges.length === 0 ? (
              <p className="small muted mb-0">Your badges will appear here. Complete a lesson to earn “First Steps”.</p>
            ) : (
              <div className="row">
                {recentBadges.map((a) => (
                  <div key={a.id} className="row" title={a.title}>
                    <BadgeMedal achievement={a} earned size={48} />
                    <span className="small"><strong>{a.title}</strong></span>
                  </div>
                ))}
              </div>
            )}
            <div className="mt-2">
              <div className="progress-label"><span>Level {lvl.level} · {lvl.title}</span><span>{lvl.xpForNext} XP to level {lvl.level + 1}</span></div>
              <ProgressBar value={lvl.progress} label="Level progress" size="sm" />
            </div>
          </section>

          <section className="card card--tight">
            <div className="row">
              <TutorFace tutorId="tavi" size={44} />
              <div className="grow small">
                <strong>Explore something new</strong>
                <div className="muted">Browse subjects from all four UK nations in Explore.</div>
              </div>
              <Link to="/explore" className="btn btn--small btn--ghost">Explore</Link>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
