import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import type { NationId } from '../curriculum/types';
import { NATIONS, getNation, BOARD_NAMES } from '../data/nations';
import { getCoursesForStage, getPathTopics, getSpecsForCourse, getSubjectFor } from '../curriculum/catalog';
import { useAtlas } from '../state/store';
import { TutorFace } from '../components/characters/TutorCharacter';
import { Icon } from '../components/ui/Icon';
import './explore.css';

export function Explore() {
  const data = useAtlas();
  const profile = data.profile;
  const [nation, setNation] = useState<NationId>(profile?.nation ?? 'england');
  const nationDef = getNation(nation);
  const defaultStage = useMemo(() => {
    if (profile && profile.nation === nation) {
      const own = nationDef.stages.find((s) => s.id === profile.stageId);
      if (own) return own.id;
    }
    const withCourses = nationDef.stages.find((s) => getCoursesForStage(nation, s.id).length > 0);
    return (withCourses ?? nationDef.stages[0]).id;
  }, [nation, nationDef, profile]);
  const [stageId, setStageId] = useState<string>(defaultStage);
  const [query, setQuery] = useState('');

  const activeStageId = nationDef.stages.some((s) => s.id === stageId) ? stageId : defaultStage;
  const stage = nationDef.stages.find((s) => s.id === activeStageId);
  const courses = useMemo(() => getCoursesForStage(nation, activeStageId), [nation, activeStageId]);
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return courses;
    return courses.filter((c) => {
      const subj = getSubjectFor(c).name.toLowerCase();
      return c.title.toLowerCase().includes(q) || subj.includes(q) || c.description.toLowerCase().includes(q) || c.topics.some((t) => t.title.toLowerCase().includes(q));
    });
  }, [courses, query]);
  const readyCount = courses.filter((c) => getPathTopics(c).length > 0).length;

  const chooseNation = (id: NationId) => {
    setNation(id);
    const nd = getNation(id);
    const withCourses = nd.stages.find((s) => getCoursesForStage(id, s.id).length > 0);
    setStageId((withCourses ?? nd.stages[0]).id);
  };

  return (
    <div className="explore">
      <header className="page-head">
        <div>
          <p className="page-head__eyebrow">Explore Mode</p>
          <h1>Explore the UK curriculum freely</h1>
          <p>Browse every nation, stage and subject without making a plan. Ready courses open real lessons; mapped courses show what is planned and say honestly that lessons are in development.</p>
        </div>
        {!profile && <Link to="/onboarding" className="btn btn--primary btn--lg">Create my free plan <Icon name="arrowRight" size={20} /></Link>}
      </header>

      <div className="explore-controls card card--tight">
        <div className="tabs mb-0" role="tablist" aria-label="Nation">
          {NATIONS.map((n) => (
            <button key={n.id} type="button" role="tab" aria-selected={nation === n.id} className={`tab${nation === n.id ? ' tab--active' : ''}`} onClick={() => chooseNation(n.id)}>
              {n.name}
            </button>
          ))}
        </div>
        <div className="row">
          <label className="field mb-0 grow">
            <span className="field__label">Stage or level</span>
            <select className="select" value={activeStageId} onChange={(e) => setStageId(e.target.value)}>
              {nationDef.stages.map((s) => (
                <option key={s.id} value={s.id}>{s.label} · {s.years}</option>
              ))}
            </select>
          </label>
          <label className="field mb-0 grow">
            <span className="field__label">Search subjects or topics</span>
            <input className="input" type="search" value={query} placeholder="For example: fractions, biology, Norman…" onChange={(e) => setQuery(e.target.value)} />
          </label>
        </div>
      </div>

      {stage && (
        <div className="callout callout--info">
          <span className="callout__label">{nationDef.name} · {stage.label} ({stage.ages} · {stage.years})</span>
          <p className="mb-1">{stage.description}</p>
          {stage.progressionNote && <p className="small mb-0"><strong>Note:</strong> {stage.progressionNote}</p>}
        </div>
      )}

      <div className="row row--between mb-2">
        <p className="mb-0 small muted"><strong>{courses.length}</strong> course{courses.length === 1 ? '' : 's'} · <strong>{readyCount}</strong> with ready lessons · <strong>{courses.length - readyCount}</strong> mapped and in development</p>
        <div className="row small muted">
          <span>Boards listed for {nationDef.name}: {nationDef.boards.map((b) => BOARD_NAMES[b].name).join(', ')}</span>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="card card--soft center">
          <p className="mb-1"><strong>No courses match “{query}”.</strong></p>
          <p className="muted mb-0">Try another word, or pick a different stage or nation.</p>
        </div>
      ) : (
        <div className="grid grid--auto explore-grid">
          {filtered.map((c) => {
            const subject = getSubjectFor(c);
            const readyTopics = getPathTopics(c);
            const specs = getSpecsForCourse(c.id);
            const mapped = c.topics.length - readyTopics.length;
            return (
              <article key={c.id} className="explore-card" style={{ ['--es' as string]: subject.soft }}>
                <div className="row row--top">
                  <TutorFace tutorId={c.tutorId} size={48} />
                  <div className="grow">
                    <div className="tiny muted">{subject.name}{c.qualification ? ` · ${c.qualification.toUpperCase()}` : ''}</div>
                    <h2 className="explore-card__title">{c.title}</h2>
                  </div>
                </div>
                <p className="small muted explore-card__desc">{c.description}</p>
                <div className="row">
                  {readyTopics.length > 0 ? <span className="chip chip--good">{readyTopics.length} topic{readyTopics.length === 1 ? '' : 's'} ready</span> : <span className="chip chip--sun">Mapped · lessons in development</span>}
                  {mapped > 0 && readyTopics.length > 0 && <span className="chip chip--neutral">+{mapped} mapped</span>}
                  {specs.length > 0 && <span className="chip chip--neutral">{specs.length} specification{specs.length === 1 ? '' : 's'}</span>}
                </div>
                {readyTopics.length > 0 && (
                  <div className="explore-card__topics">
                    {readyTopics.slice(0, 3).map((t) => <span key={t.id} className="topic-pill">{t.title}</span>)}
                    {readyTopics.length > 3 && <span className="topic-pill topic-pill--more">+{readyTopics.length - 3}</span>}
                  </div>
                )}
                <div className="row explore-card__foot">
                  <Link to={`/learn/course/${c.id}`} className={`btn btn--small ${readyTopics.length > 0 ? 'btn--primary' : 'btn--ghost'}`}>
                    {readyTopics.length > 0 ? 'Open course path' : 'See what is mapped'} <Icon name="arrowRight" size={16} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {!profile && (
        <div className="card card--soft mt-2">
          <div className="row">
            <div className="grow">
              <h2 className="card__title">Want Atlas to remember your progress?</h2>
              <p className="small muted mb-0">Create a free local plan: Tavi asks five quick questions and your dashboard remembers where you are. No account, no email.</p>
            </div>
            <Link to="/onboarding" className="btn btn--primary">Create my plan</Link>
          </div>
        </div>
      )}
    </div>
  );
}
