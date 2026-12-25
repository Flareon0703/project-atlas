import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { overallCoverage } from '../curriculum/coverage';
import { getGlossary } from '../curriculum/catalog';
import { LEAD_META } from '../curriculum/statusGuide';
import { STATUS_ORDER } from '../curriculum/types';
import { TUTORS } from '../data/tutors';
import { getNation } from '../data/nations';
import { getAllSpecs } from '../curriculum/catalog';
import { CONTENT_VERSION } from '../content/index';
import { StatusChip } from '../components/ui/Bits';
import { Icon } from '../components/ui/Icon';
import './about.css';

const REPO = 'https://github.com/Flareon0703/project-atlas';

export function About() {
  const nations = useMemo(() => overallCoverage(), []);
  const specs = useMemo(() => getAllSpecs(), []);
  const glossary = useMemo(() => getGlossary(), []);
  const totals = nations.reduce(
    (acc, n) => ({
      courses: acc.courses + n.courses,
      withLessons: acc.withLessons + n.publishedCourses,
      readyTopics: acc.readyTopics + n.learnableTopics,
      mappedTopics: acc.mappedTopics + n.mappedTopics,
      lessons: acc.lessons + n.learnableLessons,
      questions: acc.questions + n.questions,
    }),
    { courses: 0, withLessons: 0, readyTopics: 0, mappedTopics: 0, lessons: 0, questions: 0 },
  );

  return (
    <div className="about">
      <header className="page-head">
        <div>
          <p className="page-head__eyebrow">About Project Atlas</p>
          <h1>Small steps. Huge knowledge.</h1>
          <p>A completely free UK learning platform for England, Wales, Scotland and Northern Ireland. Version {CONTENT_VERSION}. Built to be honest about what it teaches, what it does not yet teach, and how it treats learners.</p>
        </div>
      </header>

      <div className="grid grid--3 mb-2">
        {[
          { icon: 'star' as const, t: 'Genuinely free', d: 'No subscriptions, premium tiers, paid features, ads or data selling. Every core feature runs in the browser at zero cost.' },
          { icon: 'profile' as const, t: 'No account needed', d: 'No sign-up, email or password. Progress lives in IndexedDB on your device and can be exported or deleted by you.' },
          { icon: 'check' as const, t: 'Honest coverage', d: 'Every topic and lesson carries a verification status. Unfinished content is labelled in development and never shown as a complete lesson.' },
          { icon: 'speaker' as const, t: 'Voices that work', d: `Browser-native text-to-speech gives each of the ${TUTORS.length} animal tutors a distinct voice identity, with full controls and a text-only mode.` },
          { icon: 'sparkle' as const, t: 'AI is optional', d: 'The offline Atlas Tutor answers from lesson content with no key and no internet. You may connect your own free AI provider; replies are clearly labelled.' },
          { icon: 'globe' as const, t: 'Four nations, done properly', d: 'Key Stages, Curriculum for Excellence levels, Progression Steps and Northern Ireland’s Key Stages are modelled separately with their own stages, subjects and qualifications.' },
        ].map((c) => (
          <article key={c.t} className="card about-promise">
            <span className="about-promise__icon"><Icon name={c.icon} size={22} /></span>
            <h2>{c.t}</h2>
            <p className="mb-0">{c.d}</p>
          </article>
        ))}
      </div>

      <section className="card mb-2">
        <h2>Coverage today — an honest snapshot</h2>
        <p>Atlas is a working platform with real lessons, but it is <strong>not yet a complete replacement for every UK curriculum subject</strong>. The numbers below are generated from the content catalogue each time this page loads. They show exactly what is mapped and what has published lessons.</p>
        <div className="table-wrap mb-2">
          <table className="table">
            <thead>
              <tr><th scope="col">Nation</th><th scope="col">Courses</th><th scope="col">With lessons</th><th scope="col">Ready topics</th><th scope="col">Mapped only</th><th scope="col">Published lessons</th><th scope="col">Questions</th></tr>
            </thead>
            <tbody>
              {nations.map((n) => (
                <tr key={n.nation}>
                  <th scope="row">{n.name}</th>
                  <td>{n.courses}</td><td>{n.publishedCourses}</td><td>{n.learnableTopics}</td><td>{n.mappedTopics}</td><td>{n.learnableLessons}</td><td>{n.questions}</td>
                </tr>
              ))}
              <tr>
                <th scope="row">Total</th>
                <td>{totals.courses}</td><td>{totals.withLessons}</td><td>{totals.readyTopics}</td><td>{totals.mappedTopics}</td><td>{totals.lessons}</td><td>{totals.questions}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="small muted mb-0">
          {specs.length} awarding-body specifications are registered; {specs.filter((s) => s.status === 'verified').length} have codes checked against the awarding body. The learning dictionary currently holds {glossary.length} subject terms taken from published lessons. The full, detailed report lives in <code>docs/CURRICULUM_COVERAGE.md</code> in the repository.
        </p>
      </section>

      <div className="grid grid--2 mb-2">
        <section className="card">
          <h2>How content status works</h2>
          <p className="small muted">The same eight statuses are used in the Content Studio and the coverage tracker. Only <strong>Published</strong> and <strong>Verified</strong> lessons can be opened by learners.</p>
          <ul className="status-list">
            {STATUS_ORDER.map((s) => (
              <li key={s}>
                <StatusChip status={s} />
                <span className="small">{LEAD_META[s].meaning}</span>
              </li>
            ))}
          </ul>
        </section>
        <section className="card">
          <h2>Curriculum sources and review</h2>
          <p>Atlas maps each nation separately from primary official sources:</p>
          <ul className="small">
            {nations.map((n) => (
              <li key={n.nation}><strong>{n.name}:</strong> {getNation(n.nation).system}. {getNation(n.nation).stages[0]?.source.label}. <span className="muted">{getNation(n.nation).notes[0]}</span></li>
            ))}
          </ul>
          <p className="small muted">Specifications are listed with code, version note and review date ({CONTENT_VERSION}). Exam boards change specifications; where a version could not be confirmed it is marked “mapped” rather than “verified”.</p>
          <p className="small muted mb-0"><strong>Lesson review status:</strong> every published lesson is original Atlas work, drafted with AI assistance and checked with automated integrity tests. A human subject specialist has not yet reviewed each lesson line by line, so lessons stay at “Published” rather than “Verified” until that review happens.</p>
        </section>
      </div>

      <div className="grid grid--2 mb-2">
        <section className="card">
          <h2>Privacy in plain English</h2>
          <ul className="small">
            <li>Atlas has no accounts and no analytics. No learner data is sent to Atlas or anyone else.</li>
            <li>Your profile, progress, notes, flashcards, settings and optional AI key are stored only in this browser.</li>
            <li>You can export everything as a JSON file and delete everything at any time in Profile. Exports never include your AI key.</li>
            <li>The optional online AI tutor sends your message and lesson context directly from your browser to the provider you chose. Nothing goes through an Atlas server. Offline Atlas Tutor sends nothing.</li>
            <li>No advertising, no tracking pixels, no selling data, no public progress or leaderboards.</li>
            <li>There is no messaging with strangers. Content is curated; learners do not publish to others.</li>
          </ul>
        </section>
        <section className="card">
          <h2>Accessibility and safety</h2>
          <ul className="small">
            <li>Targets WCAG 2.2 AA: keyboard-operable controls, visible focus rings, skip link, landmarks, labelled forms and SVG diagrams with text alternatives.</li>
            <li>Optional larger text, easy-read font (Atkinson Hyperlegible), high contrast and reduced motion, which also follows your device’s reduced-motion setting.</li>
            <li>Speech is never required: every spoken line is displayed as text with captions and transcripts for explainers.</li>
            <li>Marking feedback explains the reasoning. Written and extended answers are marked as a guide with a model answer and mark scheme, not as an infallible examiner.</li>
            <li>AI replies are labelled “AI-generated · not verified by Atlas” and are governed by age-appropriate instructions; core learning works without AI.</li>
          </ul>
        </section>
      </div>

      <div className="grid grid--2 mb-2">
        <section className="card">
          <h2>Known limitations</h2>
          <ul className="small mb-0">
            <li>Published lessons exist for a curated subset of topics. Many mapped topics and courses are in development; they are clearly labelled and cannot be opened as lessons.</li>
            <li>Lessons are drafted with AI assistance and checked by automated tests, but no human subject specialist has yet signed off every lesson line by line. “Verified” is reserved for content that has had that review.</li>
            <li>Northern Ireland GCSE mapping currently covers CCEA only; CCEA A-Levels and other boards are in progress.</li>
            <li>BTEC, T Levels and most vocational qualifications are represented in the stage model but do not yet have mapped courses.</li>
            <li>Speech uses your browser’s voices, so voice quality, availability and exact voice names differ by device and browser. No specific voice or accent is promised.</li>
            <li>Free AI tiers are optional, change often, and can rate-limit. When that happens the offline Atlas Tutor answers instead.</li>
            <li>The Content Studio is a local editorial console gated in the browser; it is not server authentication. Publishing to all users happens through the repository.</li>
            <li>Interactive widgets are original Atlas animations, not filmed videos. Lesson pages that would benefit from a video note this honestly.</li>
          </ul>
        </section>
        <section className="card">
          <h2>Open technology and credits</h2>
          <ul className="small">
            <li>Built with TypeScript, React, Vite and React Router. Styling is hand-written CSS with no UI framework.</li>
            <li>Fonts: Fredoka, Nunito and Atkinson Hyperlegible via Fontsource (SIL Open Font License).</li>
            <li>All {TUTORS.length} tutor characters, the Atlas logo, badges and interactive diagrams are original SVG artwork created for this project. No emoji are used as final tutor artwork.</li>
            <li>Artwork for the onboarding scene and nation cards was generated with AI specifically for Atlas and is included as project assets.</li>
            <li>All lesson texts, questions, mark schemes and mock papers are original Atlas work. No past exam papers or copyrighted textbook extracts are reproduced.</li>
            <li>Current in 2026: England’s 2014 National Curriculum, draft new curriculum consultation (first teaching planned 2028), made-for-Wales GCSEs, Curriculum for Excellence levels and SQA/Qualifications Scotland course codes, CCEA GCSE specifications.</li>
          </ul>
          <p className="small mt-1 mb-0">
            <a href={REPO} target="_blank" rel="noreferrer noopener">Source code on GitHub</a> · <Link to="/studio">Content Studio</Link> · <Link to="/tools">Study tools</Link>
          </p>
        </section>
      </div>

      <section className="card card--soft center">
        <h2>Small steps. Huge knowledge.</h2>
        <p className="mb-2">Atlas exists to make excellent teaching feel calm, clear and free for every learner in the UK — at their own pace, on their own device, with {TUTORS.length} animal tutors cheering them on.</p>
        <Link to="/learn" className="btn btn--primary btn--lg">Go to Learn</Link>
      </section>
    </div>
  );
}
