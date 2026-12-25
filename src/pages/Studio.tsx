import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAtlas } from '../state/store';
import { removeContentOverride, setContentOverride, updateSettings } from '../state/actions';
import { getAllCourses, getAllSpecs, getOverrideVersion, getSubjectFor } from '../curriculum/catalog';
import { courseCoverage, overallCoverage } from '../curriculum/coverage';
import { NATIONS, getNation, getStage, BOARD_NAMES } from '../data/nations';
import { LEAD_META } from '../curriculum/statusGuide';
import { STATUS_LABEL, STATUS_ORDER, type NationId, type VerificationStatus } from '../curriculum/types';
import { CONTENT_VERSION } from '../content/index';
import { sha256Hex } from '../lib/hash';
import { dayKey } from '../lib/dates';
import { Icon } from '../components/ui/Icon';
import { StatusChip, pushToast } from '../components/ui/Bits';
import './studio.css';

type Tab = 'coverage' | 'review' | 'pack' | 'guide';

const SESSION_KEY = 'project-atlas:studio-unlocked';

export function Studio() {
  const data = useAtlas();
  const settings = data.settings;
  const [unlocked, setUnlocked] = useState<boolean>(() => {
    try {
      return Boolean(settings.adminHash) && sessionStorage.getItem(SESSION_KEY) === '1';
    } catch {
      return false;
    }
  });
  const [pass, setPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [err, setErr] = useState('');
  const [tab, setTab] = useState<Tab>('coverage');
  const [nationFilter, setNationFilter] = useState<'all' | NationId>('all');
  const [stageFilter, setStageFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [reviewNation, setReviewNation] = useState<'all' | NationId>('all');
  const [reviewQuery, setReviewQuery] = useState('');
  const overrideVersion = getOverrideVersion();

  const createPassphrase = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr('');
    if (pass.length < 8) { setErr('Use at least 8 characters for the local passphrase.'); return; }
    if (pass !== confirmPass) { setErr('The two passphrases do not match.'); return; }
    const hash = await sha256Hex(pass);
    updateSettings({ adminHash: hash });
    try { sessionStorage.setItem(SESSION_KEY, '1'); } catch { /* ignore */ }
    setUnlocked(true);
    setPass('');
    setConfirmPass('');
    pushToast('Local editor passphrase set. Studio unlocked for this tab.');
  };

  const tryUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr('');
    const hash = await sha256Hex(pass);
    if (hash === settings.adminHash) {
      try { sessionStorage.setItem(SESSION_KEY, '1'); } catch { /* ignore */ }
      setUnlocked(true);
      setPass('');
    } else {
      setErr('That passphrase does not match the one saved on this device.');
    }
  };

  const lock = () => {
    try { sessionStorage.removeItem(SESSION_KEY); } catch { /* ignore */ }
    setUnlocked(false);
    pushToast('Studio locked.');
  };

  const removePassphrase = () => {
    updateSettings({ adminHash: undefined });
    try { sessionStorage.removeItem(SESSION_KEY); } catch { /* ignore */ }
    setUnlocked(false);
    pushToast('Local passphrase removed. Editorial overrides were kept.');
  };

  const courses = useMemo(() => getAllCourses(), [overrideVersion]);
  const specs = useMemo(() => getAllSpecs(), []);
  const nations = useMemo(() => overallCoverage(courses), [courses]);

  const filteredCourses = useMemo(() => {
    const q = query.trim().toLowerCase();
    return courses
      .filter((c) => (nationFilter === 'all' || c.nation === nationFilter) && (stageFilter === 'all' || c.stageId === stageFilter))
      .filter((c) => !q || c.title.toLowerCase().includes(q) || c.subjectId.includes(q) || c.id.includes(q))
      .map((c) => ({ course: c, cov: courseCoverage(c) }));
  }, [courses, nationFilter, stageFilter, query]);

  const stageOptions = useMemo(() => NATIONS.flatMap((n) => n.stages).filter((s) => nationFilter === 'all' || s.nation === nationFilter), [nationFilter]);

  const reviewTopics = useMemo(() => {
    const q = reviewQuery.trim().toLowerCase();
    const rows: { courseId: string; courseTitle: string; topicId: string; topicTitle: string; lessons: { id: string; title: string; status: VerificationStatus; lastReviewed?: string }[]; topicStatus: VerificationStatus; topicKey: string }[] = [];
    for (const c of courses) {
      if (reviewNation !== 'all' && c.nation !== reviewNation) continue;
      for (const t of c.topics) {
        if (t.lessons.length === 0) continue;
        if (q && !(`${c.title} ${t.title}`.toLowerCase().includes(q))) continue;
        rows.push({
          courseId: c.id,
          courseTitle: c.title,
          topicId: t.id,
          topicTitle: t.title,
          topicStatus: t.status,
          topicKey: `topic:${c.id}:${t.id}`,
          lessons: t.lessons.map((l) => ({ id: l.id, title: l.title, status: l.status, lastReviewed: l.lastReviewed })),
        });
      }
    }
    return rows;
  }, [courses, reviewNation, reviewQuery]);

  const downloadPack = () => {
    const pack = {
      app: 'project-atlas',
      kind: 'content-pack',
      contentVersion: CONTENT_VERSION,
      exportedAt: new Date().toISOString(),
      note: 'Atlas content pack: all courses, topics, lessons, specifications and local editorial overrides at the time of export.',
      editorialOverrides: data.contentOverrides,
      specs,
      courses,
    };
    const blob = new Blob([JSON.stringify(pack, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `atlas-content-pack-${dayKey()}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    pushToast('Content pack downloaded.');
  };

  if (!unlocked) {
    const hasPass = Boolean(settings.adminHash);
    return (
      <div className="studio-gate">
        <header className="page-head">
          <div>
            <p className="page-head__eyebrow">Content Studio</p>
            <h1>{hasPass ? 'Unlock the Content Studio' : 'Set up the Content Studio'}</h1>
            <p>The Studio is the internal editorial console for Atlas: curriculum coverage tracking, the review workflow and content-pack export. It is kept out of the learner navigation and protected by a local passphrase that never leaves this device; editor links sit on the Profile and About pages.</p>
          </div>
        </header>
        <div className="card studio-gate__card">
          <div className="callout callout--warn">
            <span className="callout__label">Honest security note</span>
            <p className="mb-0">Atlas is hosted as a static site with no server. This passphrase stops accidental access on this device, but it is <strong>not</strong> server-side authentication and must not be treated as a secret. Changes you make here are editorial overrides saved only in this browser; real content changes go through the source repository (see the Content pack tab).</p>
          </div>
          {hasPass ? (
            <form onSubmit={tryUnlock} className="stack stack--sm" style={{ maxWidth: 420 }}>
              <label className="field mb-0">
                <span className="field__label">Editor passphrase</span>
                <input className="input" type="password" autoComplete="current-password" value={pass} onChange={(e) => setPass(e.target.value)} required />
              </label>
              {err && <div className="notice notice--bad" role="alert">{err}</div>}
              <div className="row">
                <button type="submit" className="btn btn--primary" disabled={!pass}>Unlock Studio</button>
                <Link to="/profile" className="btn btn--ghost">Back to Profile</Link>
              </div>
              <button type="button" className="link-btn small" onClick={removePassphrase}>Forgotten it? Remove the local passphrase (keeps your learner data)</button>
            </form>
          ) : (
            <form onSubmit={createPassphrase} className="stack stack--sm" style={{ maxWidth: 420 }}>
              <label className="field mb-0">
                <span className="field__label">Create an editor passphrase (at least 8 characters)</span>
                <input className="input" type="password" autoComplete="new-password" value={pass} onChange={(e) => setPass(e.target.value)} required minLength={8} />
                <span className="field__hint">It is stored only as a one-way hash on this device.</span>
              </label>
              <label className="field mb-0">
                <span className="field__label">Confirm passphrase</span>
                <input className="input" type="password" autoComplete="new-password" value={confirmPass} onChange={(e) => setConfirmPass(e.target.value)} required minLength={8} />
              </label>
              {err && <div className="notice notice--bad" role="alert">{err}</div>}
              <div className="row">
                <button type="submit" className="btn btn--primary">Create passphrase and open Studio</button>
                <Link to="/profile" className="btn btn--ghost">Back to Profile</Link>
              </div>
            </form>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="studio">
      <header className="page-head">
        <div>
          <p className="page-head__eyebrow">Content Studio · internal editorial console</p>
          <h1>Curriculum coverage and review</h1>
          <p>Content version {CONTENT_VERSION}. Overrides made here are stored in this browser and applied across the app immediately.</p>
        </div>
        <div className="row">
          <button type="button" className="btn btn--ghost btn--small" onClick={lock}><Icon name="lock" size={16} /> Lock Studio</button>
          <button type="button" className="btn btn--ghost btn--small" onClick={() => { if (window.confirm('Remove the local editor passphrase? Studio overrides are kept.')) removePassphrase(); }}>Remove passphrase</button>
        </div>
      </header>

      <div className="tabs" role="tablist" aria-label="Studio sections">
        {([['coverage', 'Coverage tracker'], ['review', 'Review workflow'], ['pack', 'Content pack'], ['guide', 'Guide & limits']] as [Tab, string][]).map(([id, label]) => (
          <button key={id} type="button" role="tab" aria-selected={tab === id} className={`tab${tab === id ? ' tab--active' : ''}`} onClick={() => setTab(id)}>{label}</button>
        ))}
      </div>

      {tab === 'coverage' && (
        <div className="stack">
          <section className="card">
            <h2 className="card__title mb-1">Coverage by nation</h2>
            <p className="small muted">Never read this as “complete”. Counts show exactly what is mapped and what has published lessons. “Mapped topics” have curriculum objectives recorded but no published lessons yet.</p>
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr><th scope="col">Nation</th><th scope="col">Courses</th><th scope="col">With lessons</th><th scope="col">Ready topics</th><th scope="col">Mapped only</th><th scope="col">Objectives</th><th scope="col">Lessons</th><th scope="col">Questions</th><th scope="col">Specs</th></tr>
                </thead>
                <tbody>
                  {nations.map((n) => (
                    <tr key={n.nation}>
                      <th scope="row">{n.name}</th>
                      <td>{n.courses}</td><td>{n.publishedCourses}</td><td>{n.learnableTopics}</td><td>{n.mappedTopics}</td><td>{n.objectives}</td><td>{n.learnableLessons}</td><td>{n.questions}</td><td>{n.specs}</td>
                    </tr>
                  ))}
                  <tr>
                    <th scope="row">Total</th>
                    <td>{nations.reduce((s, n) => s + n.courses, 0)}</td>
                    <td>{nations.reduce((s, n) => s + n.publishedCourses, 0)}</td>
                    <td>{nations.reduce((s, n) => s + n.learnableTopics, 0)}</td>
                    <td>{nations.reduce((s, n) => s + n.mappedTopics, 0)}</td>
                    <td>{nations.reduce((s, n) => s + n.objectives, 0)}</td>
                    <td>{nations.reduce((s, n) => s + n.learnableLessons, 0)}</td>
                    <td>{nations.reduce((s, n) => s + n.questions, 0)}</td>
                    <td>{specs.length}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="card">
            <h2 className="card__title mb-1">Course coverage</h2>
            <div className="row mb-2">
              <label className="field mb-0">
                <span className="field__label">Nation</span>
                <select className="select" value={nationFilter} onChange={(e) => { setNationFilter(e.target.value as 'all' | NationId); setStageFilter('all'); }}>
                  <option value="all">All nations</option>
                  {NATIONS.map((n) => <option key={n.id} value={n.id}>{n.name}</option>)}
                </select>
              </label>
              <label className="field mb-0">
                <span className="field__label">Stage</span>
                <select className="select" value={stageFilter} onChange={(e) => setStageFilter(e.target.value)}>
                  <option value="all">All stages</option>
                  {stageOptions.map((s) => <option key={s.id} value={s.id}>{getNation(s.nation).name} · {s.label}</option>)}
                </select>
              </label>
              <label className="field mb-0 grow">
                <span className="field__label">Search</span>
                <input className="input" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Course, subject or id" />
              </label>
            </div>
            <p className="small muted">{filteredCourses.length} course{filteredCourses.length === 1 ? '' : 's'} shown.</p>
            <div className="table-wrap studio-table">
              <table className="table">
                <thead>
                  <tr><th scope="col">Course</th><th scope="col">Stage</th><th scope="col">Status</th><th scope="col">Ready topics</th><th scope="col">Mapped only</th><th scope="col">Lessons</th><th scope="col">Questions</th><th scope="col">Specs</th></tr>
                </thead>
                <tbody>
                  {filteredCourses.map(({ course, cov }) => (
                    <tr key={course.id}>
                      <td><strong>{course.title}</strong><div className="tiny muted">{course.id} · {getSubjectFor(course).name}</div></td>
                      <td className="small">{getNation(course.nation).name}<div className="tiny muted">{getStage(course.stageId)?.label}</div></td>
                      <td><StatusChip status={cov.status} short /></td>
                      <td>{cov.learnableTopics}</td><td>{cov.mappedTopics}</td><td>{cov.learnableLessons}/{cov.lessons}</td><td>{cov.questions}</td><td>{cov.specsMapped}/{cov.specs}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="card">
            <h2 className="card__title mb-1">Specification register ({specs.length})</h2>
            <p className="small muted">Awarding-body codes are tracked with version notes and review dates. “Verified” means the code and title were checked against the awarding body; “mapped” means the specification is mapped at summary level only.</p>
            <div className="table-wrap studio-table">
              <table className="table">
                <thead><tr><th scope="col">Specification</th><th scope="col">Board</th><th scope="col">Qualification</th><th scope="col">Code</th><th scope="col">Version</th><th scope="col">Metadata</th></tr></thead>
                <tbody>
                  {specs.map((s) => (
                    <tr key={s.id}>
                      <td><strong>{s.title}</strong><div className="tiny muted">{s.id}</div></td>
                      <td>{BOARD_NAMES[s.board].name}</td>
                      <td>{s.qualification}</td>
                      <td>{s.code}</td>
                      <td className="small">{s.version}</td>
                      <td><StatusChip status={s.status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      {tab === 'review' && (
        <div className="stack">
          <div className="notice">
            <strong>How editorial overrides work:</strong> changing a lesson or topic status here affects the whole app immediately and is saved only in this browser. Setting a lesson to anything other than Published or Verified <strong>hides it from learners</strong> (the lesson shows “not ready yet”). Reset removes the local override and restores the bundled content. Real edits to lesson text are made in the source repository.
          </div>
          <div className="row">
            <label className="field mb-0">
              <span className="field__label">Nation</span>
              <select className="select" value={reviewNation} onChange={(e) => setReviewNation(e.target.value as 'all' | NationId)}>
                <option value="all">All nations</option>
                {NATIONS.map((n) => <option key={n.id} value={n.id}>{n.name}</option>)}
              </select>
            </label>
            <label className="field mb-0 grow">
              <span className="field__label">Search course or topic</span>
              <input className="input" type="search" value={reviewQuery} onChange={(e) => setReviewQuery(e.target.value)} placeholder="For example: fractions, cell biology…" />
            </label>
          </div>
          {reviewTopics.length === 0 && <div className="card card--soft">No topics with lessons match your filters.</div>}
          {reviewTopics.map((t) => {
            const tOverride = data.contentOverrides[t.topicKey];
            return (
              <section key={`${t.courseId}-${t.topicId}`} className="card card--tight">
                <div className="row row--between">
                  <div className="grow">
                    <div className="tiny muted">{t.courseTitle}</div>
                    <h3 className="mb-0">{t.topicTitle}</h3>
                  </div>
                  <label className="row small">
                    <span className="field__label">Topic status</span>
                    <select
                      className="select select--sm"
                      aria-label={`Status for topic ${t.topicTitle}`}
                      value={tOverride?.status ?? t.topicStatus}
                      onChange={(e) => { setContentOverride(t.topicKey, { status: e.target.value as VerificationStatus }); pushToast('Topic status overridden locally.'); }}
                    >
                      {STATUS_ORDER.map((s) => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}
                    </select>
                    {tOverride && <button type="button" className="link-btn" onClick={() => removeContentOverride(t.topicKey)}>Reset</button>}
                  </label>
                </div>
                <div className="table-wrap mt-1">
                  <table className="table">
                    <thead><tr><th scope="col">Lesson</th><th scope="col">Status</th><th scope="col">Last reviewed</th><th scope="col">Local edit</th></tr></thead>
                    <tbody>
                      {t.lessons.map((l) => {
                        const key = `lesson:${t.courseId}:${t.topicId}:${l.id}`;
                        const ov = data.contentOverrides[key];
                        return (
                          <tr key={l.id}>
                            <td><strong>{l.title}</strong><div className="tiny muted">{l.id}</div></td>
                            <td>
                              <select className="select select--sm" aria-label={`Status for lesson ${l.title}`} value={ov?.status ?? l.status} onChange={(e) => { setContentOverride(key, { status: e.target.value as VerificationStatus }); pushToast('Lesson status overridden locally.'); }}>
                                {STATUS_ORDER.map((s) => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}
                              </select>
                            </td>
                            <td>
                              {ov?.lastReviewed ?? l.lastReviewed ?? '—'}
                              <button type="button" className="link-btn small" style={{ marginLeft: 8 }} onClick={() => { setContentOverride(key, { lastReviewed: dayKey() }); pushToast('Marked as reviewed today.'); }}>Mark reviewed today</button>
                            </td>
                            <td>
                              {ov ? (
                                <span className="row">
                                  <span className="chip chip--warn">Edited locally</span>
                                  <button type="button" className="link-btn small" onClick={() => { removeContentOverride(key); pushToast('Local edit reset.'); }}>Reset</button>
                                </span>
                              ) : (
                                <span className="chip chip--neutral">Bundled content</span>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </section>
            );
          })}
        </div>
      )}

      {tab === 'pack' && (
        <div className="stack">
          <section className="card">
            <h2 className="card__title mb-1">Export content pack</h2>
            <p className="small muted">Downloads a JSON snapshot of every course, topic, lesson, specification and your local editorial overrides. Use it to review content off-line, back up your edits, or prepare changes for the source repository.</p>
            <button type="button" className="btn btn--primary" onClick={downloadPack}><Icon name="download" size={17} /> Export content pack (.json)</button>
          </section>
          <section className="card">
            <h2 className="card__title mb-1">How content changes are published</h2>
            <ol className="studio-steps">
              <li><strong>Map:</strong> researchers record the nation, stage, subject, qualification, awarding organisation, specification version, strand, topic and learning objectives from official sources. Status becomes <em>Mapped</em>.</li>
              <li><strong>Develop:</strong> content designers write lessons, questions and mark schemes as source modules under <code>src/content/</code>; status becomes <em>In development</em>.</li>
              <li><strong>Review:</strong> a second reviewer checks accuracy, curriculum match, accessibility and mark schemes; status becomes <em>Awaiting review</em>, then <em>Verified</em>.</li>
              <li><strong>Publish:</strong> the lesson becomes <em>Published</em> and learners can open it. Use this browser’s Review workflow for local status corrections or to hide a lesson that needs updating.</li>
              <li><strong>Track change:</strong> when a specification or curriculum changes, mark affected topics and lessons <em>Needs updating</em> so they are hidden from learners until revised.</li>
            </ol>
            <p className="small muted mb-0">Atlas is a static site: there is no server database and no multi-user publishing. Real changes are committed to the GitHub repository and deployed automatically by GitHub Pages.</p>
          </section>
        </div>
      )}

      {tab === 'guide' && (
        <div className="stack">
          <section className="card">
            <h2 className="card__title mb-1">Content verification workflow</h2>
            <div className="table-wrap">
              <table className="table">
                <thead><tr><th scope="col">Status</th><th scope="col">What it means</th><th scope="col">Learners can open it?</th></tr></thead>
                <tbody>
                  {STATUS_ORDER.map((s) => (
                    <tr key={s}>
                      <td><StatusChip status={s} /></td>
                      <td>{LEAD_META[s].meaning}</td>
                      <td>{LEAD_META[s].learnable ? 'Yes' : 'No'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
          <section className="card">
            <h2 className="card__title mb-1">What this CMS does — and does not do</h2>
            <ul className="studio-limits">
              <li><strong>Does:</strong> coverage tracking for every nation, stage and course; a register of every specification; status and review-date edits with immediate effect; local publish/unpublish; content-pack export; export of the local editorial override log.</li>
              <li><strong>Does not:</strong> authenticate editors on a server (static hosting cannot keep a secret in the browser); store edits for other devices; create brand-new lesson bodies from the browser. Those are written in the source repository through reviewed pull requests.</li>
              <li><strong>Think before overriding:</strong> every override applies only to this browser. Learners on other devices still see the bundled content.</li>
            </ul>
          </section>
        </div>
      )}
    </div>
  );
}
