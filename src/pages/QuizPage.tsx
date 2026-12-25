import { useMemo, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import type { Question } from '../content/types';
import type { AttemptKind } from '../state/types';
import { buildDiagnostic, buildMockExam, buildQuickQuiz, buildRevisionQuiz, buildTopicPractice, collectTopicQuestions } from '../assessment/session';
import type { ScoreSummary } from '../assessment/mark';
import { findTopic, getCourse, getDefaultSpecId, getSubjectFor, getTutorFor } from '../curriculum/catalog';
import { getTutor } from '../data/tutors';
import { useAtlas } from '../state/store';
import { finishQuiz, recordQuestionOutcomes, type ActionOutcome } from '../state/actions';
import { getActiveCourses } from '../revision/planner';
import { TutorCharacter } from '../components/characters/TutorCharacter';
import { TutorLine } from '../components/lesson/TutorLine';
import { QuizPlay, QuizReview, ScoreRing, type GradedItem } from '../components/lesson/QuizPlay';
import { BadgeMedal } from '../components/ui/BadgeMedal';
import { Icon } from '../components/ui/Icon';
import { seededRng } from '../lib/rng';
import './quiz.css';

interface Setup {
  kind: AttemptKind;
  eyebrow: string;
  title: string;
  intro: string;
  tutorId: string;
  tutorLine: string;
  questions: Question[];
  timerSeconds?: number;
  exitTo: string;
  exitLabel: string;
  ctx: { courseId: string; topicId?: string };
  origin: Record<string, { courseId: string; topicId: string }>;
  emptyMessage?: string;
}

function collectOrigin(courses: ReturnType<typeof getActiveCourses>): Record<string, { courseId: string; topicId: string }> {
  const map: Record<string, { courseId: string; topicId: string }> = {};
  for (const c of courses) {
    for (const t of c.topics) {
      for (const q of collectTopicQuestions(t)) map[q.id] = { courseId: c.id, topicId: t.id };
    }
  }
  return map;
}

function buildSetup(seg: string, courseId: string, topicId: string, data: ReturnType<typeof useAtlas>): Setup | null {
  const active = getActiveCourses(data);
  const rng = seededRng(`${seg}:${Date.now()}`);

  if (seg === 'quick' || seg === 'revision-quiz') {
    const isRevision = seg === 'revision-quiz';
    const questions = isRevision ? buildRevisionQuiz(active, data.questionStats, 8, rng) : buildQuickQuiz(active, 8, rng);
    return {
      kind: 'quick-quiz',
      eyebrow: 'Revision',
      title: isRevision ? 'Mixed revision quiz' : 'Quick quiz',
      intro: isRevision
        ? 'Eight questions weighted towards the questions you got wrong before, then mixed questions from your studied topics.'
        : 'Eight mixed questions across your active subjects, up to two from each topic.',
      tutorId: 'quill',
      tutorLine: 'A short quiz is the best way to find out what has really stuck. Answer each question, read the feedback, and do not worry about mistakes — I use them to plan your next revision.',
      questions,
      exitTo: '/revision',
      exitLabel: 'Revision Centre',
      ctx: { courseId: active[0]?.id ?? '' },
      origin: collectOrigin(active),
      emptyMessage: active.length === 0 ? 'Start a lesson in one of your subjects first. Once you have studied something, I can build quizzes from it.' : 'There are no quiz questions available for your subjects yet.',
    };
  }

  if (seg === 'practice') {
    const found = findTopic(courseId, topicId);
    if (!found) return null;
    const { course, topic } = found;
    const specId = data.profile?.subjects.find((s) => s.courseId === course.id)?.specId ?? getDefaultSpecId(course);
    const questions = buildTopicPractice(topic, 10, rng);
    return {
      kind: 'quiz',
      eyebrow: `${topic.strand} · Topic practice`,
      title: `${topic.title}: practice`,
      intro: `Up to ten questions from this topic, including its lessons, checkpoint and booster. This is untimed practice and does not change your checkpoint result.`,
      tutorId: getTutorFor(course, topic).id,
      tutorLine: `Let’s practise ${topic.title} together. Read the feedback after every question — that is where the learning happens.`,
      questions,
      exitTo: `/learn/course/${course.id}${specId ? `?spec=${encodeURIComponent(specId)}` : ''}`,
      exitLabel: 'Subject path',
      ctx: { courseId: course.id, topicId: topic.id },
      origin: collectOrigin([course]),
      emptyMessage: 'This topic has no practice questions yet.',
    };
  }

  if (seg === 'diagnostic') {
    const course = getCourse(courseId);
    if (!course) return null;
    const subject = getSubjectFor(course);
    const specId = data.profile?.subjects.find((s) => s.courseId === course.id)?.specId ?? getDefaultSpecId(course);
    const questions = buildDiagnostic(course, rng, 12);
    return {
      kind: 'diagnostic',
      eyebrow: `${subject.name} · Diagnostic`,
      title: `${course.title}: find your gaps`,
      intro: 'One question from each ready topic. There is no pass or fail — the result shows which topics to focus on first. It is fine to guess or skip ideas you have not learned yet.',
      tutorId: course.tutorId,
      tutorLine: 'This is not a test for a grade. It is a map: it shows both of us where to start. If you do not know an answer, choose your best idea and read the explanation.',
      questions,
      exitTo: `/learn/course/${course.id}${specId ? `?spec=${encodeURIComponent(specId)}` : ''}`,
      exitLabel: 'Subject path',
      ctx: { courseId: course.id },
      origin: collectOrigin([course]),
      emptyMessage: 'This course has no published questions to build a diagnostic from yet.',
    };
  }

  if (seg === 'mock') {
    const course = getCourse(courseId);
    if (!course) return null;
    const mock = buildMockExam(course, { count: 20 }, rng);
    const specId = data.profile?.subjects.find((s) => s.courseId === course.id)?.specId ?? getDefaultSpecId(course);
    return {
      kind: 'mock',
      eyebrow: 'Mock examination',
      title: mock.title,
      intro: `${mock.questions.length} questions in ${mock.minutes} minutes, balanced across the ready topics in this course. Questions are original Atlas questions in exam style — not real exam board papers.`,
      tutorId: course.tutorId,
      tutorLine: 'This is a timed mock paper. Find a quiet spot, put your notes away, and do your best. If the timer runs out, unanswered questions score zero — but you can retake it whenever you like, and your mock history keeps your best attempts.',
      questions: mock.questions,
      timerSeconds: mock.minutes * 60,
      exitTo: `/learn/course/${course.id}${specId ? `?spec=${encodeURIComponent(specId)}` : ''}`,
      exitLabel: 'Subject path',
      ctx: { courseId: course.id },
      origin: collectOrigin([course]),
      emptyMessage: 'This course needs at least a few published topics before a mock paper can be built.',
    };
  }

  return null;
}

export function QuizPage() {
  const data = useAtlas();
  const location = useLocation();
  const { courseId = '', topicId = '' } = useParams();
  const seg = location.pathname.split('/')[2] ?? '';
  const [setup] = useState<Setup | null>(() => buildSetup(seg, courseId, topicId, data));
  const [phase, setPhase] = useState<'intro' | 'running' | 'result'>('intro');
  const [outcome, setOutcome] = useState<ActionOutcome | null>(null);
  const [score, setScore] = useState<ScoreSummary | null>(null);
  const [graded, setGraded] = useState<GradedItem[]>([]);
  const [minutes, setMinutes] = useState(0);

  const weakFromDiagnostic = useMemo(() => {
    if (!setup || setup.kind !== 'diagnostic') return [];
    const counts = new Map<string, { missed: number; total: number }>();
    for (const g of graded) {
      const origin = setup.origin[g.question.id];
      if (!origin) continue;
      const cur = counts.get(origin.topicId) ?? { missed: 0, total: 0 };
      cur.total += 1;
      if (!g.result.correct) cur.missed += 1;
      counts.set(origin.topicId, cur);
    }
    return [...counts.entries()]
      .filter(([, c]) => c.missed > 0)
      .map(([tid, c]) => ({ topicId: tid, ...c }))
      .sort((a, b) => b.missed - a.missed);
  }, [graded, setup]);

  if (!setup) {
    return (
      <div className="card">
        <h1>Quiz not found</h1>
        <p>That quiz type does not exist.</p>
        <Link to="/revision" className="btn btn--primary">Revision Centre</Link>
      </div>
    );
  }

  const tutor = getTutor(setup.tutorId);

  if (setup.questions.length === 0) {
    return (
      <div className="card">
        <h1>{setup.title}</h1>
        <p>{setup.emptyMessage ?? 'No questions are available yet.'}</p>
        <div className="row">
          <Link to={setup.exitTo} className="btn btn--primary">{setup.exitLabel}</Link>
          <Link to="/learn" className="btn btn--ghost">Go to Learn</Link>
        </div>
      </div>
    );
  }

  const onFinished = (s: ScoreSummary, list: GradedItem[], mins: number) => {
    const out = finishQuiz(
      setup.kind,
      { courseId: setup.ctx.courseId, topicId: setup.ctx.topicId, title: setup.title },
      { awarded: s.awarded, max: s.max, percent: s.percent, correctCount: s.correctCount, total: s.total, minutes: mins },
    );
    setOutcome(out);
    setScore(s);
    setGraded(list);
    setMinutes(mins);
    setPhase('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (phase === 'running') {
    return (
      <QuizPlay
        questions={setup.questions}
        title={setup.title}
        exitTo={setup.exitTo}
        exitLabel={setup.exitLabel}
        timerSeconds={setup.timerSeconds}
        onGraded={(q, res) => {
          const origin = setup.origin[q.id] ?? { courseId: setup.ctx.courseId, topicId: setup.ctx.topicId ?? '' };
          if (origin.courseId) recordQuestionOutcomes([{ question: q, correct: res.correct }], origin);
        }}
        onFinished={onFinished}
      />
    );
  }

  if (phase === 'result' && score && outcome) {
    const pct = score.percent;
    const line =
      pct >= 80
        ? `Excellent — ${pct}%. You have a strong grasp of this material. Keep it fresh with a short revision session soon.`
        : pct >= 50
          ? `Good effort — ${pct}%. You know a lot already. Look at the review below, then focus on the questions you missed.`
          : `You scored ${pct}%. That is useful information, not a failure: it shows exactly where to start. Read the explanations below, try some practice, and come back in a few days.`;
    return (
      <div className="quiz-result">
        <section className="card result-hero result-hero--pass">
          <div className="result-hero__art">
            <TutorCharacter tutor={tutor} size={165} expression={pct >= 80 ? 'celebration' : pct >= 50 ? 'happy' : 'supportive'} />
          </div>
          <div className="grow">
            <p className="page-head__eyebrow">{setup.eyebrow}</p>
            <h1>{setup.title} complete</h1>
            <div className="row mb-2">
              <ScoreRing percent={pct} label="Score" />
              <div className="stack stack--sm">
                <span className="chip chip--neutral">{score.correctCount} of {score.total} fully correct</span>
                <span className="chip chip--neutral">{score.awarded} of {score.max} marks</span>
                {setup.kind === 'mock' && <span className="chip chip--neutral"><Icon name="clock" size={14} /> {Math.round(minutes)} min used</span>}
                <span className="chip chip--sun">+{outcome.xpGained} XP</span>
                {outcome.leveledUp && <span className="chip chip--lilac">Level up! Level {outcome.level}</span>}
              </div>
            </div>
            <TutorLine tutorId={tutor.id} text={line} showCharacter={false} label={`${tutor.name} · ${tutor.role}`} />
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
              <Link to={setup.exitTo} className="btn btn--primary btn--lg">{setup.exitLabel}</Link>
              <button type="button" className="btn btn--ghost btn--lg" onClick={() => { setPhase('intro'); setScore(null); setOutcome(null); setGraded([]); }}>
                Back to start
              </button>
            </div>
          </div>
        </section>

        {setup.kind === 'diagnostic' && (
          <section className="card mt-2">
            <h2>Where to focus first</h2>
            {weakFromDiagnostic.length === 0 ? (
              <p className="mb-0">You answered the diagnostic questions for every topic correctly. Excellent — start with the first lesson or go straight to the checkpoint.</p>
            ) : (
              <>
                <p className="muted small">Topics ranked by the questions you missed. Practise each one, then read the lesson again if needed.</p>
                <ol className="diagnostic-list">
                  {weakFromDiagnostic.map((w) => {
                    const found = findTopic(setup.ctx.courseId, w.topicId);
                    if (!found) return null;
                    return (
                      <li key={w.topicId}>
                        <div className="grow">
                          <strong>{found.topic.title}</strong>
                          <div className="small muted">{w.missed} of {w.total} questions missed</div>
                        </div>
                        <Link to={`/quiz/practice/${setup.ctx.courseId}/${w.topicId}`} className="btn btn--small btn--primary">Practise</Link>
                      </li>
                    );
                  })}
                </ol>
              </>
            )}
          </section>
        )}

        <QuizReview graded={graded} />
      </div>
    );
  }

  return (
    <div className="quiz-intro card">
      <div className="row row--between mb-2">
        <Link to={setup.exitTo} className="btn btn--ghost btn--small"><Icon name="arrowLeft" size={16} /> {setup.exitLabel}</Link>
        <span className="chip chip--neutral">{setup.eyebrow}</span>
      </div>
      <h1>{setup.title}</h1>
      <p className="lead">{setup.intro}</p>
      <div className="row mb-2">
        <span className="chip chip--neutral">{setup.questions.length} questions</span>
        {setup.timerSeconds ? (
          <span className="chip chip--sun"><Icon name="clock" size={14} /> {Math.round(setup.timerSeconds / 60)} min timer</span>
        ) : (
          <span className="chip chip--good">Untimed</span>
        )}
        <span className="chip chip--neutral">Original Atlas questions</span>
        {setup.kind === 'mock' && <span className="chip chip--neutral">Saved to mock history</span>}
      </div>
      <TutorLine tutorId={setup.tutorId} text={setup.tutorLine} showCharacter characterSize={125} expression="happy" />
      {setup.timerSeconds && <div className="notice notice--warn mb-2">The timer starts when you press Start. If you leave the page, the attempt is not saved. When time runs out, the quiz finishes automatically with the answers you have given.</div>}
      <div className="row">
        <button type="button" className="btn btn--accent btn--lg" onClick={() => setPhase('running')}>
          Start <Icon name="arrowRight" size={20} />
        </button>
        <Link to={setup.exitTo} className="btn btn--ghost btn--lg">Not now</Link>
      </div>
    </div>
  );
}
