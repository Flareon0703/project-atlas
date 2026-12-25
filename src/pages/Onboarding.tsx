import { useMemo, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import type { NationId } from '../curriculum/types';
import { NATIONS, getNation, getYearOption, BOARD_NAMES } from '../data/nations';
import { TUTORS, getTutor } from '../data/tutors';
import { getSpec, getSpecsForCourse, getDefaultSpecId, getPathTopics, getUpcomingTopics, getSubjectFor, isQualificationCourse } from '../curriculum/catalog';
import { getCoursesForSelection } from '../curriculum/catalog';
import { useAtlas } from '../state/store';
import { completeOnboarding, updateProfile } from '../state/actions';
import { speakTutor, useSpeechState } from '../speech/useSpeech';
import { TutorCharacter, TutorFace } from '../components/characters/TutorCharacter';
import { Icon, LogoMark } from '../components/ui/Icon';
import { ToastStack, pushToast } from '../components/ui/Bits';
import type { LearnerProfile, SubjectChoice } from '../state/types';
import './onboarding.css';

type Step = 'welcome' | 'discover' | 'system' | 'year' | 'subjects' | 'goals' | 'tutors';
const STEPPER: Step[] = ['system', 'year', 'subjects', 'goals', 'tutors'];

const GOALS: { id: string; label: string; detail: string }[] = [
  { id: 'catch-up', label: 'Catch up in a subject', detail: 'Fill gaps with clear explanations and practice.' },
  { id: 'exams', label: 'Get ready for exams', detail: 'Checkpoints, mock papers and revision with Quill.' },
  { id: 'keep-fresh', label: 'Keep skills fresh', detail: 'Short daily sessions to remember what you have learned.' },
  { id: 'something-new', label: 'Try something new', detail: 'Explore topics outside your normal timetable.' },
  { id: 'habit', label: 'Build a learning habit', detail: 'Small steps every day. No pressure, no punishments.' },
  { id: 'confidence', label: 'Feel more confident', detail: 'Go at your own pace and revisit lessons whenever you like.' },
];

const GOAL_MINUTES = [10, 15, 20, 30, 45];

function Stepper({ current }: { current: number }) {
  return (
    <div className="onboarding-stepper" aria-label={`Onboarding step ${current + 1} of ${STEPPER.length}`}>
      <span className="onboarding-stepper__text">
        Step {current + 1} of {STEPPER.length}
      </span>
      <div className="step-dots" aria-hidden="true">
        {STEPPER.map((s, i) => (
          <span key={s} className={`step-dot${i === current ? ' step-dot--on' : i < current ? ' step-dot--done' : ''}`} />
        ))}
      </div>
    </div>
  );
}

export function Onboarding() {
  const data = useAtlas();
  const navigate = useNavigate();
  const location = useLocation();
  const editing = new URLSearchParams(location.search).get('edit') === '1' && Boolean(data.profile);
  const existing = editing ? data.profile : null;

  const [step, setStep] = useState<Step>(editing ? 'system' : 'welcome');
  const [nation, setNation] = useState<NationId | null>(existing?.nation ?? null);
  const [yearOptionId, setYearOptionId] = useState<string | null>(existing?.yearOptionId ?? null);
  const [selected, setSelected] = useState<Record<string, { specId?: string }>>(() => {
    const map: Record<string, { specId?: string }> = {};
    for (const s of existing?.subjects ?? []) map[s.courseId] = { specId: s.specId };
    return map;
  });
  const [goals, setGoals] = useState<string[]>(existing?.goals ?? []);
  const [dailyGoal, setDailyGoal] = useState<number>(existing?.dailyGoalMinutes ?? 15);
  const speech = useSpeechState();

  const nationDef = nation ? getNation(nation) : null;
  const yearOption = getYearOption(yearOptionId ?? undefined) ?? null;

  const courses = useMemo(() => {
    if (!nation || !yearOption) return [];
    return getCoursesForSelection(nation, yearOption.stageId, yearOption.qualification);
  }, [nation, yearOption]);

  const grouped = useMemo(() => {
    const map = new Map<string, typeof courses>();
    for (const c of courses) {
      const key = c.group ?? getSubjectFor(c).name;
      map.set(key, [...(map.get(key) ?? []), c]);
    }
    return [...map.entries()];
  }, [courses]);

  const selectedCourses = useMemo(() => courses.filter((c) => selected[c.id]), [courses, selected]);

  const tutorIds = useMemo(() => {
    const ids = ['tavi'];
    for (const c of selectedCourses) if (!ids.includes(c.tutorId)) ids.push(c.tutorId);
    if (!ids.includes('quill')) ids.push('quill');
    return ids;
  }, [selectedCourses]);

  if (step === 'welcome') {
    return (
      <div className="onboarding onboarding--splash">
        <div className="onboarding-splash">
          <img src="assets/scene-hills.jpg" alt="" className="onboarding-splash__bg" />
          <div className="onboarding-splash__shade" />
          <div className="onboarding-splash__top">
            <span className="onboarding-brand"><LogoMark size={40} /> Project Atlas</span>
            <span className="onboarding-splash__free">100% free · No account needed</span>
          </div>
          <div className="onboarding-splash__content">
            <div className="onboarding-splash__art">
              <TutorCharacter tutorId="tavi" size={230} expression="happy" />
            </div>
            <div className="onboarding-splash__copy">
              <p className="onboarding-splash__eyebrow">Welcome to Atlas</p>
              <h1>Small steps. Huge knowledge.</h1>
              <p className="onboarding-splash__lead">
                Hi, I’m Tavi! I’ll help you choose your learning journey across England, Wales, Scotland or Northern Ireland — then you can learn with me and my animal tutor friends.
              </p>
              <div className="onboarding-splash__actions">
                <button type="button" className="btn btn--accent btn--lg" onClick={() => setStep('discover')}>
                  Let’s go <Icon name="arrowRight" size={20} />
                </button>
                <Link to="/explore" className="btn btn--ghost btn--lg onboarding-splash__ghost">Just looking? Explore first</Link>
              </div>
              <p className="onboarding-splash__note">No sign-up. Your progress is saved only in this browser.</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (step === 'discover') {
    return (
      <div className="onboarding onboarding--simple">
        <header className="onboarding__header">
          <Link to="/onboarding" className="onboarding-brand onboarding-brand--dark" onClick={(e) => { e.preventDefault(); setStep('welcome'); }}>
            <LogoMark size={36} /> Project Atlas
          </Link>
        </header>
        <main className="onboarding__panel">
          <p className="page-head__eyebrow">What is Atlas?</p>
          <h1>Everything you need to learn, in one friendly place</h1>
          <p className="onboarding__lead">Atlas is a completely free UK learning platform. Tavi will ask five quick questions so your dashboard only shows the right subjects for your nation and stage.</p>
          <div className="onboarding-features">
            {[
              { t: 'Step-by-step paths', d: 'Lessons unlock one small step at a time. Pass a topic checkpoint to move on.', c: 'sky', g: 'learn' as const },
              { t: 'Animal tutors with voices', d: `${TUTORS.length} original tutors for the subject areas, each with their own look, personality and voice.`, c: 'peach', g: 'speaker' as const },
              { t: 'Revision with Quill', d: 'Flashcards, quick quizzes and mock papers built from what you have actually learned.', c: 'mint', g: 'revision' as const },
              { t: 'Free forever', d: 'No subscriptions, no premium tier, no ads. Works without AI and without an account.', c: 'lilac', g: 'star' as const },
            ].map((f) => (
              <article key={f.t} className={`onboarding-feature onboarding-feature--${f.c}`}>
                <span className="onboarding-feature__icon"><Icon name={f.g} size={26} /></span>
                <h2>{f.t}</h2>
                <p>{f.d}</p>
              </article>
            ))}
          </div>
          <div className="onboarding__actions">
            <button type="button" className="btn btn--ghost" onClick={() => setStep('welcome')}><Icon name="arrowLeft" size={18} /> Back</button>
            <button type="button" className="btn btn--primary btn--lg" onClick={() => setStep('system')}>Start <Icon name="arrowRight" size={20} /></button>
          </div>
        </main>
        <ToastStack />
      </div>
    );
  }

  const currentIndex = STEPPER.indexOf(step);
  const goBack = () => {
    if (step === 'system') setStep('discover');
    else {
      const prev = STEPPER[currentIndex - 1];
      if (prev) setStep(prev);
    }
  };

  const chooseNation = (id: NationId) => {
    setNation(id);
    setYearOptionId(null);
    setSelected({});
  };

  const chooseYear = (optId: string) => {
    setYearOptionId(optId);
    const opt = getYearOption(optId);
    if (!opt) return;
    const nextCourses = nation ? getCoursesForSelection(nation, opt.stageId, opt.qualification) : [];
    const valid = new Set(nextCourses.map((c) => c.id));
    setSelected((prev) => Object.fromEntries(Object.entries(prev).filter(([id]) => valid.has(id))));
  };

  const toggleCourse = (courseId: string) => {
    setSelected((prev) => {
      const next = { ...prev };
      if (next[courseId]) {
        delete next[courseId];
        return next;
      }
      const course = courses.find((c) => c.id === courseId);
      const specId = course && isQualificationCourse(course) ? getDefaultSpecId(course, yearOption?.qualification) : undefined;
      next[courseId] = { specId };
      return next;
    });
  };

  const setSpec = (courseId: string, specId: string) => {
    setSelected((prev) => ({ ...prev, [courseId]: { specId } }));
  };

  const selectAllReady = () => {
    const ready = courses.filter((c) => getPathTopics(c).length > 0);
    setSelected((prev) => {
      const next = { ...prev };
      for (const c of ready) {
        if (!next[c.id]) next[c.id] = { specId: isQualificationCourse(c) ? getDefaultSpecId(c, yearOption?.qualification) : undefined };
      }
      return next;
    });
  };

  const finish = () => {
    if (!nation || !yearOption || selectedCourses.length === 0) return;
    const subjects: SubjectChoice[] = selectedCourses.map((c) => ({
      courseId: c.id,
      subjectId: c.subjectId,
      qualification: c.qualification ?? yearOption.qualification,
      specId: selected[c.id]?.specId,
    }));
    const profile: LearnerProfile = {
      createdAt: existing?.createdAt ?? new Date().toISOString(),
      mode: 'school',
      nation,
      stageId: yearOption.stageId,
      yearOptionId: yearOption.id,
      yearLabel: yearOption.label,
      subjects,
      goals,
      dailyGoalMinutes: dailyGoal,
      displayName: existing?.displayName,
    };
    if (editing) {
      updateProfile(profile);
      navigate('/profile');
    } else {
      completeOnboarding(profile);
      navigate('/', { replace: true });
    }
  };

  return (
    <div className="onboarding onboarding--simple">
      <header className="onboarding__header">
        <Link to="/" className="onboarding-brand onboarding-brand--dark" onClick={(e) => { if (!editing) { e.preventDefault(); setStep('welcome'); } }}>
          <LogoMark size={36} /> Project Atlas
        </Link>
        {editing && <Link to="/profile" className="btn btn--ghost btn--small">Cancel</Link>}
      </header>

      <main className="onboarding__panel">
        <Stepper current={currentIndex} />

        {step === 'system' && (
          <section aria-labelledby="ob-title">
            <p className="page-head__eyebrow">Question 1 · Education system</p>
            <h1 id="ob-title">Which education system do you learn in?</h1>
            <p className="onboarding__lead">The UK has four different systems. Choose yours and Atlas shows the right stages, subjects and qualifications.</p>
            <div className="nation-grid" role="radiogroup" aria-label="Education system">
              {NATIONS.map((n) => {
                const on = nation === n.id;
                return (
                  <button key={n.id} type="button" role="radio" aria-checked={on} className={`nation-card${on ? ' nation-card--on' : ''}`} onClick={() => chooseNation(n.id)}>
                    <img src={n.image} alt="" className="nation-card__img" loading="lazy" />
                    <span className="nation-card__body">
                      <span className="nation-card__name">{n.name}</span>
                      <span className="nation-card__system">{n.system}</span>
                      <span className="nation-card__tag">{n.tagline}</span>
                      {on && <span className="nation-card__check"><Icon name="check" size={16} /> Selected</span>}
                    </span>
                  </button>
                );
              })}
            </div>
            {nationDef && (
              <div className="callout callout--info onboarding__note">
                <strong>About {nationDef.name}:</strong> {nationDef.description}
                {nationDef.notes[0] && <span> {nationDef.notes[0]}</span>}
              </div>
            )}
            <div className="onboarding__actions">
              <button type="button" className="btn btn--ghost" onClick={goBack}><Icon name="arrowLeft" size={18} /> Back</button>
              <button type="button" className="btn btn--primary btn--lg" disabled={!nation} onClick={() => setStep('year')}>
                Continue <Icon name="arrowRight" size={20} />
              </button>
            </div>
          </section>
        )}

        {step === 'year' && nationDef && (
          <section aria-labelledby="ob-title">
            <p className="page-head__eyebrow">Question 2 · Year or stage</p>
            <h1 id="ob-title">Which year or stage are you in?</h1>
            <p className="onboarding__lead">You chose <strong>{nationDef.name}</strong>. Pick your year group, level or qualification stage. You can change this later.</p>
            <div className="year-grid" role="radiogroup" aria-label="Year or stage">
              {nationDef.yearOptions.map((opt) => {
                const on = yearOptionId === opt.id;
                return (
                  <button key={opt.id} type="button" role="radio" aria-checked={on} className={`year-card${on ? ' year-card--on' : ''}`} onClick={() => chooseYear(opt.id)}>
                    <span className="year-card__label">{opt.label}</span>
                    {opt.hint && <span className="year-card__hint">{opt.hint}</span>}
                  </button>
                );
              })}
            </div>
            {yearOption && (() => {
              const st = nationDef.stages.find((s) => s.id === yearOption.stageId);
              if (!st) return null;
              return (
                <div className="card card--soft onboarding__stage-note">
                  <h2 className="card__title">{st.label} <span className="chip">{st.ages}</span></h2>
                  <p className="mb-1">{st.description}</p>
                  {st.progressionNote && <p className="small muted mb-0"><strong>Good to know:</strong> {st.progressionNote}</p>}
                </div>
              );
            })()}
            <div className="onboarding__actions">
              <button type="button" className="btn btn--ghost" onClick={goBack}><Icon name="arrowLeft" size={18} /> Back</button>
              <button type="button" className="btn btn--primary btn--lg" disabled={!yearOption} onClick={() => setStep('subjects')}>
                Continue <Icon name="arrowRight" size={20} />
              </button>
            </div>
          </section>
        )}

        {step === 'subjects' && yearOption && (
          <section aria-labelledby="ob-title">
            <p className="page-head__eyebrow">Question 3 · Subjects, qualifications and exam boards</p>
            <h1 id="ob-title">Which subjects do you want to learn?</h1>
            <p className="onboarding__lead">
              These subjects come from <strong>{nationDef?.name} · {yearOption.label}</strong>. Pick as many as you like. Subjects marked <em>Available now</em> have complete lessons; the others are mapped to the curriculum and clearly marked as in development.
            </p>
            <div className="row mb-2">
              <button type="button" className="btn btn--small btn--ghost" onClick={selectAllReady}>Select all available now</button>
              <button type="button" className="btn btn--small btn--ghost" onClick={() => setSelected({})}>Clear</button>
              <span className="muted small" aria-live="polite">{selectedCourses.length} selected</span>
            </div>
            {grouped.length === 0 && <div className="notice">No courses are mapped for this stage yet. Pick another stage or explore first.</div>}
            <div className="stack">
              {grouped.map(([group, list]) => (
                <section key={group} className="subject-group">
                  <h2 className="subject-group__title">{group}</h2>
                  <div className="subject-grid">
                    {list.map((c) => {
                      const subject = getSubjectFor(c);
                      const on = Boolean(selected[c.id]);
                      const ready = getPathTopics(c).length;
                      const mapped = getUpcomingTopics(c).length;
                      return (
                        <div key={c.id} className={`subject-pick${on ? ' subject-pick--on' : ''}`}>
                          <button type="button" className="subject-pick__main" aria-pressed={on} onClick={() => toggleCourse(c.id)}>
                            <TutorFace tutorId={c.tutorId} size={44} />
                            <span className="grow">
                              <span className="subject-pick__title">{c.title}</span>
                              <span className="subject-pick__meta">
                                {subject.name}{c.qualification ? ` · ${c.qualification.toUpperCase().replace('A-LEVEL', 'A-Level').replace('NATIONAL-5', 'National 5').replace('NATIONAL-4', 'National 4').replace('ADVANCED-HIGHER', 'Advanced Higher').replace('HIGHER', 'Higher').replace('GCSE', 'GCSE')}` : ''}
                              </span>
                              <span className="subject-pick__status">
                                {ready > 0 ? <span className="chip chip--good">{ready} topic{ready === 1 ? '' : 's'} ready</span> : <span className="chip chip--sun">Mapped · lessons in development</span>}
                                {ready > 0 && mapped > 0 && <span className="chip chip--neutral">+{mapped} mapped</span>}
                              </span>
                            </span>
                            <span className={`subject-pick__tick${on ? ' subject-pick__tick--on' : ''}`} aria-hidden="true">{on ? <Icon name="check" size={16} /> : <Icon name="plus" size={16} />}</span>
                          </button>
                          {on && c.specs && c.specs.length > 0 && (() => {
                            const specs = getSpecsForCourse(c.id);
                            const chosen = selected[c.id]?.specId ?? getDefaultSpecId(c, yearOption.qualification);
                            return (
                              <label className="subject-pick__spec">
                                <span className="field__label">Exam board and specification</span>
                                <select className="select" value={chosen ?? ''} onChange={(e) => setSpec(c.id, e.target.value)}>
                                  {specs.map((s) => (
                                    <option key={s.id} value={s.id}>
                                      {BOARD_NAMES[s.board].name} · {s.code} — {s.title}
                                    </option>
                                  ))}
                                </select>
                                {chosen && getSpec(chosen) && (
                                  <span className="field__hint">
                                    {getSpec(chosen)?.version}{getSpec(chosen)?.assessment ? ` · ${getSpec(chosen)?.assessment}` : ''}
                                  </span>
                                )}
                              </label>
                            );
                          })()}
                        </div>
                      );
                    })}
                  </div>
                </section>
              ))}
            </div>
            <div className="onboarding__actions">
              <button type="button" className="btn btn--ghost" onClick={goBack}><Icon name="arrowLeft" size={18} /> Back</button>
              <button type="button" className="btn btn--primary btn--lg" disabled={selectedCourses.length === 0} onClick={() => setStep('goals')}>
                Continue <Icon name="arrowRight" size={20} />
              </button>
            </div>
          </section>
        )}

        {step === 'goals' && (
          <section aria-labelledby="ob-title">
            <p className="page-head__eyebrow">Question 4 · Learning goals</p>
            <h1 id="ob-title">What would you like to get from Atlas?</h1>
            <p className="onboarding__lead">This is optional. Your goals help Tavi and Quill suggest what to do next. They never limit what you can learn.</p>
            <div className="goal-grid" role="group" aria-label="Learning goals">
              {GOALS.map((g) => {
                const on = goals.includes(g.id);
                return (
                  <button key={g.id} type="button" role="checkbox" aria-checked={on} className={`goal-card${on ? ' goal-card--on' : ''}`} onClick={() => setGoals((prev) => (on ? prev.filter((x) => x !== g.id) : [...prev, g.id]))}>
                    <span className="goal-card__check" aria-hidden="true">{on ? <Icon name="check" size={15} /> : null}</span>
                    <span className="goal-card__label">{g.label}</span>
                    <span className="goal-card__detail">{g.detail}</span>
                  </button>
                );
              })}
            </div>
            <h2 className="mt-2">How much time feels comfortable on a normal day?</h2>
            <p className="muted small">This is a gentle target, not a rule. Missing a day never resets your progress and never loses XP.</p>
            <div className="row" role="radiogroup" aria-label="Daily goal minutes">
              {GOAL_MINUTES.map((m) => (
                <button key={m} type="button" role="radio" aria-checked={dailyGoal === m} className={`minute-chip${dailyGoal === m ? ' minute-chip--on' : ''}`} onClick={() => setDailyGoal(m)}>
                  {m} min
                </button>
              ))}
            </div>
            <div className="onboarding__actions">
              <button type="button" className="btn btn--ghost" onClick={goBack}><Icon name="arrowLeft" size={18} /> Back</button>
              <button type="button" className="btn btn--primary btn--lg" onClick={() => setStep('tutors')}>
                Continue <Icon name="arrowRight" size={20} />
              </button>
            </div>
          </section>
        )}

        {step === 'tutors' && (
          <section aria-labelledby="ob-title">
            <p className="page-head__eyebrow">Question 5 · Meet your tutors</p>
            <h1 id="ob-title">Say hello to your animal tutors</h1>
            <p className="onboarding__lead">Every tutor is an original Atlas character with their own look, personality and voice. Tap “Hear my voice” to listen. You can change Tutor Voices at any time in Profile.</p>
            {speech.supported === false && <div className="notice notice--warn mb-2">Speech is not available in this browser, so the voice buttons will stay silent. Everything is always shown as text, so you can learn fully without audio.</div>}
            <div className="tutor-grid">
              {tutorIds.map((id) => {
                const t = getTutor(id);
                return (
                  <article key={id} className="tutor-card" style={{ ['--tc' as string]: t.colorSoft }}>
                    <div className="tutor-card__art"><TutorCharacter tutor={t} size={124} expression={id === 'tavi' ? 'happy' : 'idle'} /></div>
                    <div className="tutor-card__body">
                      <h2 className="tutor-card__name">{t.name} <span className="tutor-card__species">the {t.species}</span></h2>
                      <p className="tutor-card__role">{t.role}</p>
                      <p className="tutor-card__tag">{t.tagline}</p>
                      <p className="tutor-card__voice"><strong>Voice:</strong> {t.voice.description}</p>
                      <div className="tutor-card__actions">
                        <button
                          type="button"
                          className="btn btn--small btn--ghost"
                          onClick={() => {
                            if (!speech.supported) pushToast('Speech is not available in this browser.');
                            else if (!speakTutor(id, t.voice.greeting)) pushToast('Tutor Voices is set to Muted. Change it in Profile to hear greetings.');
                          }}
                        >
                          <Icon name="speaker" size={16} /> Hear my voice
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
            <div className="card card--soft onboarding__summary">
              <h2 className="card__title">Your plan</h2>
              <p className="mb-1">
                <strong>{nationDef?.name}</strong> · {yearOption?.label} · <strong>{selectedCourses.length}</strong> subject{selectedCourses.length === 1 ? '' : 's'}
                {goals.length > 0 ? ` · ${goals.length} goal${goals.length === 1 ? '' : 's'}` : ''} · {dailyGoal} min a day
              </p>
              <p className="small muted mb-0">Progress is stored in this browser only. You can export or delete it any time from Profile. No account, no email, no ads.</p>
            </div>
            <div className="onboarding__actions">
              <button type="button" className="btn btn--ghost" onClick={goBack}><Icon name="arrowLeft" size={18} /> Back</button>
              <button type="button" className="btn btn--accent btn--lg" onClick={finish}>
                {editing ? 'Save changes' : 'Start learning'} <Icon name="sparkle" size={20} />
              </button>
            </div>
          </section>
        )}
      </main>
      <ToastStack />
    </div>
  );
}
