import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useAtlas } from '../state/store';
import { buildRevisionPlan } from '../revision/planner';
import { cardAccuracy } from '../revision/srs';
import { getPathTopics } from '../curriculum/catalog';
import { formatDate, formatRelativeDay } from '../lib/dates';
import { TutorLine } from '../components/lesson/TutorLine';
import { ProgressBar, StatTile } from '../components/ui/Bits';
import { Icon } from '../components/ui/Icon';
import './revision.css';

export function Revision() {
  const data = useAtlas();
  const plan = useMemo(() => buildRevisionPlan(data), [data]);
  const studied = plan.studiedCourses;
  const accuracy = cardAccuracy(data.revisionSessions);
  const totalCards = Object.keys(data.cards).length;

  const quillText =
    totalCards === 0 && studied.length === 0
      ? 'Hello, I’m Quill, your revision tutor. Finish a lesson and I will turn its key facts into flashcards for you. Until then, open Learn and take one small step — or try a quick quiz once you have a studied subject.'
      : `Let’s revise smart, not just long. ${
          plan.dueCount > 0 ? `You have ${plan.dueCount} flashcard${plan.dueCount === 1 ? '' : 's'} due today. ` : totalCards > 0 ? 'No flashcards are due today. ' : ''
        }${
          plan.weakTopics.length > 0 ? `Your weakest topic right now is ${plan.weakTopics[0].title} (${Math.round(plan.weakTopics[0].accuracy * 100)}% accuracy). ` : ''
        }One short activity is enough for today. Missing a day is never a problem here.`;

  const readyTopics = studied.flatMap((c) => getPathTopics(c).map((t) => ({ course: c, topic: t })));
  const mockCourses = studied.filter((c) => getPathTopics(c).length >= 2);

  return (
    <div className="revision">
      <header className="page-head">
        <div>
          <p className="page-head__eyebrow">Revision Centre</p>
          <h1>Revise with Quill</h1>
          <p>Your plan is built from your real activity: the cards due today, the questions you got wrong, and the topics you have studied. No streak to lose, no punishments.</p>
        </div>
      </header>

      <section className="revision-hero card">
        <div className="revision-hero__art">
          <TutorLine tutorId="quill" text={quillText} showCharacter characterSize={165} expression={plan.dueCount > 0 ? 'happy' : 'supportive'} label="Quill · Revision tutor" />
        </div>
        <div className="revision-hero__actions">
          {plan.dueCount > 0 ? (
            <Link to="/revision/session" className="btn btn--primary btn--lg">
              Start today’s revision ({plan.dueCount} due) <Icon name="arrowRight" size={20} />
            </Link>
          ) : totalCards > 0 ? (
            <Link to="/revision/session?mode=ahead" className="btn btn--primary btn--lg">Review ahead — no cards due <Icon name="arrowRight" size={20} /></Link>
          ) : (
            <Link to="/learn" className="btn btn--primary btn--lg">Learn something first <Icon name="arrowRight" size={20} /></Link>
          )}
          {studied.length > 0 && <Link to="/quiz/revision-quiz" className="btn btn--ghost btn--lg">Mixed revision quiz</Link>}
        </div>
      </section>

      <div className="grid grid--4 mb-2">
        <StatTile icon="revision" label="Cards due today" value={plan.dueCount} tone="blue" />
        <StatTile icon="learn" label="Flashcards in your deck" value={totalCards} tone="mint" />
        <StatTile icon="sparkle" label="Weak topics spotted" value={plan.weakTopics.length} tone="sun" />
        <StatTile icon="check" label="Session recall rate" value={accuracy === null ? '—' : `${Math.round(accuracy * 100)}%`} tone="lilac" />
      </div>

      <div className="home-grid">
        <div className="stack">
          <section className="card">
            <div className="card__head">
              <h2 className="card__title"><Icon name="map" size={22} /> Today’s plan</h2>
              <span className="chip chip--neutral">About {data.profile?.dailyGoalMinutes ?? 15} min suggested</span>
            </div>
            <ol className="plan-list">
              {plan.recommendations.map((rec, i) => (
                <li key={rec.id} className="plan-item">
                  <span className="plan-item__num" aria-hidden="true">{i + 1}</span>
                  <div className="grow">
                    <strong>{rec.title}</strong>
                    <p className="small muted mb-1">{rec.detail}</p>
                    {rec.reason === 'due-cards' && <Link to="/revision/session" className="btn btn--small btn--primary">Start flashcards</Link>}
                    {rec.reason === 'weak-topic' && rec.courseId && rec.topicId && (
                      <Link to={`/quiz/practice/${rec.courseId}/${rec.topicId}`} className="btn btn--small btn--primary">Practise this topic</Link>
                    )}
                    {rec.reason === 'quick-quiz' && <Link to="/quiz/quick" className="btn btn--small btn--primary">Start quick quiz</Link>}
                    {rec.reason === 'mock' && rec.courseId && <Link to={`/quiz/mock/${rec.courseId}`} className="btn btn--small btn--primary">Start mock paper</Link>}
                    {rec.reason === 'start' && <Link to="/learn" className="btn btn--small btn--primary">Open Learn</Link>}
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="card">
            <div className="card__head">
              <h2 className="card__title"><Icon name="sparkle" size={22} /> Weak topics from your history</h2>
              <Link to="/quiz/revision-quiz" className="small">Mixed revision quiz</Link>
            </div>
            {plan.weakTopics.length === 0 ? (
              <p className="mb-0 muted">Nothing looks weak yet. Answer a few quiz or checkpoint questions and Quill will spot patterns here. {studied.length > 0 ? 'A mixed quick quiz is a good way to check yourself.' : ''}</p>
            ) : (
              <ul className="weak-list">
                {plan.weakTopics.map((w) => (
                  <li key={`${w.courseId}-${w.topicId}`}>
                    <div className="grow">
                      <strong>{w.title}</strong>
                      <div className="small muted">{w.courseTitle} · {w.attempts} question attempt{w.attempts === 1 ? '' : 's'}</div>
                      <div className="progress-label mt-1"><span>Accuracy</span><span>{Math.round(w.accuracy * 100)}%</span></div>
                      <ProgressBar value={w.accuracy} tone={w.accuracy < 0.5 ? 'sun' : 'blue'} size="sm" label={`${w.title} accuracy`} />
                    </div>
                    <Link to={`/quiz/practice/${w.courseId}/${w.topicId}`} className="btn btn--small btn--primary">Practise</Link>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="card">
            <div className="card__head">
              <h2 className="card__title"><Icon name="learn" size={22} /> Revise any topic you have studied</h2>
            </div>
            {readyTopics.length === 0 ? (
              <p className="muted mb-0">Topics appear here once you add a subject with ready lessons. <Link to="/onboarding?edit=1">Add a subject</Link>.</p>
            ) : (
              <div className="grid grid--2">
                {readyTopics.map(({ course, topic }) => (
                  <div key={`${course.id}-${topic.id}`} className="study-topic">
                    <div className="grow">
                      <strong>{topic.title}</strong>
                      <div className="tiny muted">{course.title}</div>
                    </div>
                    <Link to={`/quiz/practice/${course.id}/${topic.id}`} className="btn btn--small btn--ghost">Practise</Link>
                    <Link to={`/learn/course/${course.id}`} className="btn btn--small btn--ghost">Open path</Link>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        <aside className="stack">
          <section className="card">
            <h2 className="card__title mb-2"><Icon name="revision" size={22} /> Study tools</h2>
            <div className="stack stack--sm">
              <Link to="/quiz/quick" className="tool-link"><span className="tool-link__icon"><Icon name="sparkle" size={20} /></span><span className="grow"><strong>Quick quiz</strong><span className="small muted">8 mixed questions, untimed</span></span><Icon name="arrowRight" size={18} /></Link>
              <Link to="/quiz/revision-quiz" className="tool-link"><span className="tool-link__icon"><Icon name="replay" size={20} /></span><span className="grow"><strong>Mixed revision quiz</strong><span className="small muted">Weighted towards past mistakes</span></span><Icon name="arrowRight" size={18} /></Link>
              <Link to="/revision/session" className="tool-link"><span className="tool-link__icon"><Icon name="revision" size={20} /></span><span className="grow"><strong>Flashcard session</strong><span className="small muted">Spaced repetition with Quill</span></span><Icon name="arrowRight" size={18} /></Link>
            </div>
            <h3 className="mt-2 mb-1">Mock examinations</h3>
            {mockCourses.length === 0 ? (
              <p className="small muted mb-0">Mock papers unlock when one of your subjects has at least two ready topics.</p>
            ) : (
              <div className="stack stack--sm">
                {mockCourses.map((c) => (
                  <Link key={c.id} to={`/quiz/mock/${c.id}`} className="tool-link"><span className="tool-link__icon"><Icon name="clock" size={20} /></span><span className="grow"><strong>{c.title}</strong><span className="small muted">Timed mock paper · exam style</span></span><Icon name="arrowRight" size={18} /></Link>
                ))}
              </div>
            )}
            {studied.length > 0 && (
              <>
                <h3 className="mt-2 mb-1">Find your gaps</h3>
                <div className="stack stack--sm">
                  {studied.map((c) => (
                    <Link key={c.id} to={`/quiz/diagnostic/${c.id}`} className="tool-link"><span className="tool-link__icon"><Icon name="eye" size={20} /></span><span className="grow"><strong>Diagnostic: {c.title}</strong><span className="small muted">One question per topic, no pass or fail</span></span><Icon name="arrowRight" size={18} /></Link>
                  ))}
                </div>
              </>
            )}
          </section>

          <section className="card">
            <h2 className="card__title mb-2"><Icon name="clock" size={22} /> Recent revision</h2>
            {data.revisionSessions.length === 0 ? (
              <p className="small muted mb-0">No sessions yet. Finish a lesson to add flashcards, then start a session.</p>
            ) : (
              <ul className="session-list">
                {[...data.revisionSessions].reverse().slice(0, 5).map((s, i) => (
                  <li key={i}>
                    <span className="grow small"><strong>{s.cards} card{s.cards === 1 ? '' : 's'}</strong> · {s.correct} remembered</span>
                    <span className="chip chip--neutral">{Math.round((s.correct / Math.max(1, s.cards)) * 100)}%</span>
                    <span className="tiny muted">{formatRelativeDay(s.at)}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="card card--soft">
            <h2 className="card__title mb-1">How revision works in Atlas</h2>
            <ul className="small mb-0 how-list">
              <li><strong>Active recall:</strong> try to remember before you reveal the answer.</li>
              <li><strong>Spaced repetition:</strong> cards you find easy come back later; tricky cards come back sooner.</li>
              <li><strong>Mistakes are data:</strong> wrong answers feed Quill’s plan, not a punishment.</li>
              <li><strong>You are in charge:</strong> choose any studied topic, stop any session, or skip a day.</li>
            </ul>
            <p className="tiny muted mt-1 mb-0">Scheduler reviewed {formatDate(new Date().toISOString())}.</p>
          </section>
        </aside>
      </div>
    </div>
  );
}
