import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { getGlossary, getSubjectFor, getCourse } from '../curriculum/catalog';
import { getSubject } from '../data/subjects';
import { ELEMENTS, FORMULAS, FORMULA_GROUPS, TIMELINE_EVENTS, type ElementInfo } from '../data/tools';
import { useAtlas } from '../state/store';
import { addNote, deleteNote, updateNote } from '../state/actions';
import { Visual } from '../components/visuals/Visuals';
import { Icon, type IconName } from '../components/ui/Icon';
import { pushToast } from '../components/ui/Bits';
import { wordCount } from '../lib/text';
import { formatRelativeDay } from '../lib/dates';
import './tools.css';

type ToolId = 'dictionary' | 'formulas' | 'elements' | 'timeline' | 'writing' | 'notes';

const TOOLS: { id: ToolId; label: string; icon: IconName; blurb: string }[] = [
  { id: 'dictionary', label: 'Learning dictionary', icon: 'learn', blurb: 'Subject terms from Atlas lessons' },
  { id: 'formulas', label: 'Formula library', icon: 'sparkle', blurb: 'Maths, physics and chemistry' },
  { id: 'elements', label: 'Atom explorer', icon: 'globe', blurb: 'First 20 elements' },
  { id: 'timeline', label: 'Timeline explorer', icon: 'clock', blurb: 'Key moments in UK history' },
  { id: 'writing', label: 'Writing workshop', icon: 'edit', blurb: 'Check clarity as you write' },
  { id: 'notes', label: 'My notes', icon: 'revision', blurb: 'Your own study notes' },
];

function estimateFlesch(text: string): { score: number; label: string } | null {
  const sentences = text.split(/[.!?]+/).map((s) => s.trim()).filter((s) => s.length > 0);
  const words = text.trim().split(/\s+/).filter((w) => /[a-z0-9]/i.test(w));
  if (sentences.length === 0 || words.length < 5) return null;
  let syllables = 0;
  for (const w of words) {
    const clean = w.toLowerCase().replace(/[^a-z]/g, '');
    const groups = clean.match(/[aeiouy]+/g);
    let count = groups ? groups.length : 1;
    if (clean.endsWith('e') && count > 1 && !clean.endsWith('le')) count -= 1;
    syllables += Math.max(1, count);
  }
  const score = 206.835 - 1.015 * (words.length / sentences.length) - 84.6 * (syllables / words.length);
  const rounded = Math.round(score);
  const label = rounded >= 70 ? 'Easy to read' : rounded >= 55 ? 'Fairly clear' : rounded >= 40 ? 'Fairly difficult' : 'Dense — try shorter sentences';
  return { score: rounded, label };
}

function DictionaryTool() {
  const glossary = useMemo(() => getGlossary(), []);
  const [query, setQuery] = useState('');
  const [subject, setSubject] = useState('all');
  const subjects = useMemo(() => [...new Set(glossary.map((g) => g.subjectId))], [glossary]);
  const q = query.trim().toLowerCase();
  const results = glossary.filter((g) => (subject === 'all' || g.subjectId === subject) && (!q || g.term.toLowerCase().includes(q) || g.meaning.toLowerCase().includes(q)));
  return (
    <section aria-label="Learning dictionary">
      <div className="row mb-2">
        <label className="field mb-0 grow">
          <span className="field__label">Search terms and meanings</span>
          <input className="input" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="For example: numerator, osmosis, variable…" />
        </label>
        <label className="field mb-0">
          <span className="field__label">Subject</span>
          <select className="select" value={subject} onChange={(e) => setSubject(e.target.value)}>
            <option value="all">All subjects</option>
            {subjects.map((s) => <option key={s} value={s}>{getSubject(s).name}</option>)}
          </select>
        </label>
      </div>
      <p className="small muted">{results.length} term{results.length === 1 ? '' : 's'} from published Atlas lessons. Every meaning is written for Atlas; definitions are collected automatically from lesson vocabulary.</p>
      {glossary.length === 0 && <div className="notice">No vocabulary has been collected yet.</div>}
      <dl className="dict-grid">
        {results.slice(0, 80).map((g, i) => (
          <div key={`${g.term}-${i}`} className="dict-card">
            <dt>{g.term}</dt>
            <dd>{g.meaning}</dd>
            <dd className="dict-card__meta">
              <span className="chip chip--neutral">{getSubject(g.subjectId).name}</span>
              {g.lessonId && g.topicId && <Link to={`/learn/${g.courseId}/${g.topicId}/${g.lessonId}`} className="small">From: {g.lessonTitle}</Link>}
            </dd>
          </div>
        ))}
      </dl>
      {results.length > 80 && <p className="small muted">Showing the first 80 of {results.length} matches. Narrow your search to see more.</p>}
    </section>
  );
}

function FormulaTool() {
  const [group, setGroup] = useState('All');
  const list = FORMULAS.filter((f) => group === 'All' || f.group === group);
  return (
    <section aria-label="Formula library">
      <div className="tabs" role="tablist" aria-label="Formula group">
        {['All', ...FORMULA_GROUPS].map((g) => (
          <button key={g} type="button" role="tab" aria-selected={group === g} className={`tab${group === g ? ' tab--active' : ''}`} onClick={() => setGroup(g)}>{g}</button>
        ))}
      </div>
      <div className="grid grid--2">
        {list.map((f) => (
          <article key={f.name} className="formula-card">
            <div className="row row--between"><h3 className="mb-0">{f.name}</h3><span className="chip chip--neutral">{f.group}</span></div>
            <p className="formula-card__expr">{f.expr}</p>
            <p className="small muted mb-0">{f.variables}</p>
          </article>
        ))}
      </div>
      <p className="tiny muted mt-2">Use the symbols that your specification lists — different exam boards sometimes use slightly different notation. Atlas shows the most common forms in UK courses.</p>
    </section>
  );
}

function ElementTool() {
  const [selected, setSelected] = useState<ElementInfo>(ELEMENTS.find((e) => e.symbol === 'C') as ElementInfo);
  return (
    <section aria-label="Atom explorer">
      <p className="small muted">Choose any of the first 20 elements to see its electrons arranged in shells, plus the numbers of protons, neutrons and electrons in its most common atom.</p>
      <div className="element-grid" role="group" aria-label="Elements">
        {ELEMENTS.map((e) => (
          <button key={e.symbol} type="button" className={`element-btn${selected.symbol === e.symbol ? ' element-btn--on' : ''}`} aria-pressed={selected.symbol === e.symbol} onClick={() => setSelected(e)}>
            <span className="element-btn__z">{e.z}</span>
            <span className="element-btn__sym">{e.symbol}</span>
            <span className="element-btn__name">{e.name}</span>
          </button>
        ))}
      </div>
      <div className="card element-detail mt-2">
        <div className="grow">
          <h2 className="mb-1">{selected.name} ({selected.symbol})</h2>
          <div className="row mb-2">
            <span className="chip">Atomic number {selected.z}</span>
            <span className="chip chip--neutral">Group {selected.group === 0 ? '0' : selected.group}</span>
            <span className="chip chip--neutral">Period {selected.period}</span>
            <span className="chip chip--neutral">Relative atomic mass {selected.mass}</span>
          </div>
          <p className="mb-1"><strong>Electron arrangement:</strong> {selected.shells.join(', ')}</p>
          <p className="small muted mb-0">{selected.fact}</p>
        </div>
        <div className="element-detail__viz">
          <Visual spec={{ widget: 'atom', symbol: selected.symbol, element: selected.name, protons: selected.z, neutrons: selected.neutrons, electrons: selected.z, shells: selected.shells }} />
        </div>
      </div>
    </section>
  );
}

function TimelineTool() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  return (
    <section aria-label="Timeline explorer">
      <p className="small muted">A quick overview of key events that shaped the UK. Dates are deliberately simple; each exam board studies different periods in depth, so always check your specification.</p>
      <ol className="timeline-explorer">
        {TIMELINE_EVENTS.map((e, i) => (
          <li key={e.when}>
            <button type="button" className={`timeline-explorer__btn${openIndex === i ? ' is-open' : ''}`} aria-expanded={openIndex === i} onClick={() => setOpenIndex(openIndex === i ? null : i)}>
              <span className="timeline-explorer__when">{e.when}</span>
              <span className="timeline-explorer__peek">{openIndex === i ? 'Hide' : 'Read more'}</span>
            </button>
            {openIndex === i ? <p className="timeline-explorer__text">{e.text}</p> : <p className="timeline-explorer__teaser">{e.text.slice(0, 78)}…</p>}
          </li>
        ))}
      </ol>
    </section>
  );
}

const OVERUSED: { words: string[]; advice: string }[] = [
  { words: ['very', 'really', 'extremely', 'totally'], advice: 'Choose one precise word instead: “very cold” → “freezing”.' },
  { words: ['good', 'nice', 'bad', 'big', 'small'], advice: 'These are vague. Say what makes it good, or how big it is.' },
  { words: ['a lot', 'lots', 'many things'], advice: 'Be specific: how many, or which things?' },
  { words: ['thing', 'stuff'], advice: 'Name the thing directly so the reader knows exactly what you mean.' },
  { words: ['said'], advice: 'Vary reporting verbs: argued, explained, insisted, whispered.' },
];

function WritingTool() {
  const data = useAtlas();
  const [text, setText] = useState('');
  const [title, setTitle] = useState('');
  const words = wordCount(text);
  const chars = text.length;
  const sentences = text.split(/[.!?]+/).map((s) => s.trim()).filter((s) => s.length > 0).length;
  const avg = sentences > 0 ? words / sentences : 0;
  const flesch = estimateFlesch(text);
  const lower = ` ${text.toLowerCase().replace(/[^a-z\s]/g, ' ').replace(/\s+/g, ' ')} `;
  const flagged = OVERUSED.map((o) => ({
    advice: o.advice,
    hits: o.words.map((w) => ({ word: w, count: w === 'a lot' || w === 'many things' ? (lower.match(new RegExp(` ${w} `, 'g')) ?? []).length : (lower.match(new RegExp(` ${w}\\b`, 'g')) ?? []).length })).filter((h) => h.count > 0),
  })).filter((o) => o.hits.length > 0);

  return (
    <section aria-label="Writing workshop">
      <p className="small muted">Paste or type a piece of writing. The workshop checks its length, sentence variety, approximate readability and overused words. Everything stays in this browser tab and is never uploaded.</p>
      <label className="field">
        <span className="field__label">Your writing</span>
        <textarea className="textarea" rows={9} value={text} onChange={(e) => setText(e.target.value)} placeholder="Type or paste your paragraph here…" />
      </label>
      <div className="grid grid--4 mb-2">
        <div className="wstat"><span className="wstat__num">{words}</span><span className="wstat__label">words</span></div>
        <div className="wstat"><span className="wstat__num">{sentences}</span><span className="wstat__label">sentences</span></div>
        <div className="wstat"><span className="wstat__num">{avg ? avg.toFixed(1) : '—'}</span><span className="wstat__label">words per sentence</span></div>
        <div className="wstat"><span className="wstat__num">{flesch ? flesch.score : '—'}</span><span className="wstat__label">{flesch ? flesch.label : 'readability score'}</span></div>
      </div>
      <div className="callout callout--tip">
        <span className="callout__label">Writing coach tips</span>
        <ul className="mb-0">
          {chars === 0 && <li>Start writing (or paste a draft) and live tips will appear here.</li>}
          {chars > 0 && sentences === 0 && <li>Add full stops to separate your sentences.</li>}
          {avg > 22 && <li>Your sentences average {avg.toFixed(0)} words. Try splitting long sentences into two.</li>}
          {sentences > 0 && avg <= 22 && <li>Sentence length is comfortable for most readers.</li>}
          {flagged.map((f) => (
            <li key={f.advice}>
              {f.hits.map((h) => <strong key={h.word}>{h.word} ({h.count}) </strong>)} — {f.advice}
            </li>
          ))}
          {flagged.length === 0 && words > 10 && <li>No overused words spotted. Nice, precise word choice.</li>}
        </ul>
      </div>
      {text.trim().length > 0 && (
        <div className="row">
          <input className="input grow" style={{ maxWidth: 280 }} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Note title (optional)" aria-label="Note title" />
          <button
            type="button"
            className="btn btn--primary"
            onClick={() => {
              const t = title.trim() || `Writing draft ${new Date().toLocaleDateString('en-GB')}`;
              const id = addNote(t, text, data.profile?.subjects[0]?.courseId);
              pushToast('Saved to My notes.');
              setTitle('');
              void id;
            }}
          >
            <Icon name="plus" size={16} /> Save as note
          </button>
        </div>
      )}
    </section>
  );
}

function NotesTool() {
  const data = useAtlas();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [courseId, setCourseId] = useState('');
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const activeCourses = (data.profile?.subjects ?? []).map((s) => getCourse(s.courseId)).filter(Boolean);

  const startNew = () => {
    setEditingId('new');
    setTitle('');
    setBody('');
    setCourseId('');
  };
  const startEdit = (id: string) => {
    const n = data.notes.find((x) => x.id === id);
    if (!n) return;
    setEditingId(id);
    setTitle(n.title);
    setBody(n.body);
    setCourseId(n.courseId ?? '');
  };
  const save = () => {
    if (!body.trim() && !title.trim()) return;
    if (editingId === 'new') addNote(title, body, courseId || undefined);
    else if (editingId) updateNote(editingId, { title: title.trim() || 'Untitled note', body });
    setEditingId(null);
    pushToast('Note saved.');
  };

  return (
    <section aria-label="My notes">
      <div className="row row--between mb-2">
        <p className="small muted mb-0">Notes are saved only in this browser with your learner data, and they are included in Export My Data.</p>
        {editingId === null && <button type="button" className="btn btn--primary" onClick={startNew}><Icon name="plus" size={16} /> New note</button>}
      </div>

      {editingId !== null && (
        <div className="card card--tight mb-2">
          <label className="field">
            <span className="field__label">Title</span>
            <input className="input" value={title} onChange={(e) => setTitle(e.target.value)} maxLength={100} placeholder="For example: Causes of the Black Death" />
          </label>
          <label className="field">
            <span className="field__label">Note</span>
            <textarea className="textarea" value={body} onChange={(e) => setBody(e.target.value)} maxLength={8000} placeholder="Write what you want to remember…" />
          </label>
          {editingId === 'new' && activeCourses.length > 0 && (
            <label className="field">
              <span className="field__label">Link to a subject (optional)</span>
              <select className="select" value={courseId} onChange={(e) => setCourseId(e.target.value)}>
                <option value="">General</option>
                {activeCourses.map((c) => <option key={c!.id} value={c!.id}>{c!.title}</option>)}
              </select>
            </label>
          )}
          <div className="row">
            <button type="button" className="btn btn--primary" onClick={save} disabled={!title.trim() && !body.trim()}>Save note</button>
            <button type="button" className="btn btn--ghost" onClick={() => setEditingId(null)}>Cancel</button>
          </div>
        </div>
      )}

      {data.notes.length === 0 && editingId === null ? (
        <div className="card card--soft center">
          <p className="mb-1"><strong>No notes yet.</strong></p>
          <p className="muted small mb-0">Write a short note after each lesson — explaining ideas in your own words is one of the strongest revision techniques.</p>
        </div>
      ) : (
        <div className="stack stack--sm">
          {data.notes.map((n) => {
            const c = n.courseId ? getCourse(n.courseId) : undefined;
            return (
              <article key={n.id} className="note-card">
                <div className="row row--between">
                  <h3 className="mb-0">{n.title}</h3>
                  <span className="tiny muted">{formatRelativeDay(n.updatedAt)}</span>
                </div>
                {c && <span className="chip chip--neutral">{getSubjectFor(c).name}</span>}
                <p className="note-card__body">{n.body || <em className="muted">Empty note</em>}</p>
                <div className="row">
                  <button type="button" className="btn btn--small btn--ghost" onClick={() => startEdit(n.id)}><Icon name="edit" size={15} /> Edit</button>
                  {deletingId === n.id ? (
                    <>
                      <button type="button" className="btn btn--small btn--danger" onClick={() => { deleteNote(n.id); setDeletingId(null); pushToast('Note deleted.'); }}>Delete for good</button>
                      <button type="button" className="btn btn--small btn--ghost" onClick={() => setDeletingId(null)}>Keep</button>
                    </>
                  ) : (
                    <button type="button" className="btn btn--small btn--ghost" onClick={() => setDeletingId(n.id)}><Icon name="trash" size={15} /> Delete</button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

export function Tools() {
  const [tool, setTool] = useState<ToolId>('dictionary');
  const active = TOOLS.find((t) => t.id === tool) as (typeof TOOLS)[number];
  return (
    <div className="tools">
      <header className="page-head">
        <div>
          <p className="page-head__eyebrow">Study tools</p>
          <h1>Tools that help you learn</h1>
          <p>Six small tools that do real jobs. Each one works entirely in your browser at no cost.</p>
        </div>
      </header>

      <div className="tools-layout">
        <nav className="tools-nav" aria-label="Study tools">
          {TOOLS.map((t) => (
            <button key={t.id} type="button" className={`tools-nav__btn${tool === t.id ? ' tools-nav__btn--on' : ''}`} aria-pressed={tool === t.id} onClick={() => setTool(t.id)}>
              <span className="tools-nav__icon"><Icon name={t.icon} size={20} /></span>
              <span className="grow"><strong>{t.label}</strong><span className="tiny muted">{t.blurb}</span></span>
            </button>
          ))}
        </nav>
        <div className="card tools-panel">
          <h2 className="mb-1">{active.label}</h2>
          {tool === 'dictionary' && <DictionaryTool />}
          {tool === 'formulas' && <FormulaTool />}
          {tool === 'elements' && <ElementTool />}
          {tool === 'timeline' && <TimelineTool />}
          {tool === 'writing' && <WritingTool />}
          {tool === 'notes' && <NotesTool />}
        </div>
      </div>
    </div>
  );
}
