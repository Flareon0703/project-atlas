import { useEffect } from 'react';
import { HashRouter, Route, Routes } from 'react-router-dom';
import { initStore, useAtlasReady } from './state/store';
import { Layout } from './components/layout/Layout';
import { ToastStack } from './components/ui/Bits';
import { LogoMark } from './components/ui/Icon';
import { Onboarding } from './pages/Onboarding';
import { Home } from './pages/Home';
import { Learn } from './pages/Learn';
import { SubjectPath } from './pages/SubjectPath';
import { LessonPlayer } from './pages/LessonPlayer';
import { Checkpoint } from './pages/Checkpoint';
import { Booster } from './pages/Booster';
import { QuizPage } from './pages/QuizPage';
import { Revision } from './pages/Revision';
import { RevisionSession } from './pages/RevisionSession';
import { Achievements } from './pages/Achievements';
import { Profile } from './pages/Profile';
import { Explore } from './pages/Explore';
import { Tools } from './pages/Tools';
import { Studio } from './pages/Studio';
import { About } from './pages/About';
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="card center">
      <h1>Page not found</h1>
      <p className="muted">That page does not exist in Atlas. Check the address, or head back to a familiar place.</p>
      <div className="row" style={{ justifyContent: 'center' }}>
        <Link to="/" className="btn btn--primary">Home</Link>
        <Link to="/explore" className="btn btn--ghost">Explore</Link>
      </div>
    </div>
  );
}

export default function App() {
  const ready = useAtlasReady();

  useEffect(() => {
    void initStore();
  }, []);

  if (!ready) {
    return (
      <div className="loading-screen">
        <LogoMark size={64} />
        <h1 className="mb-0">Project Atlas</h1>
        <p>Loading your local learning data…</p>
      </div>
    );
  }

  return (
    <HashRouter>
      <Routes>
        <Route path="/onboarding" element={<Onboarding />} />
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="learn" element={<Learn />} />
          <Route path="learn/course/:courseId" element={<SubjectPath />} />
          <Route path="learn/:courseId/:topicId/:lessonId" element={<LessonPlayer />} />
          <Route path="checkpoint/:courseId/:topicId" element={<Checkpoint />} />
          <Route path="booster/:courseId/:topicId" element={<Booster />} />
          <Route path="quiz/quick" element={<QuizPage />} />
          <Route path="quiz/revision-quiz" element={<QuizPage />} />
          <Route path="quiz/practice/:courseId/:topicId" element={<QuizPage />} />
          <Route path="quiz/diagnostic/:courseId" element={<QuizPage />} />
          <Route path="quiz/mock/:courseId" element={<QuizPage />} />
          <Route path="revision" element={<Revision />} />
          <Route path="revision/session" element={<RevisionSession />} />
          <Route path="achievements" element={<Achievements />} />
          <Route path="profile" element={<Profile />} />
          <Route path="explore" element={<Explore />} />
          <Route path="tools" element={<Tools />} />
          <Route path="studio" element={<Studio />} />
          <Route path="about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
      <ToastStack />
    </HashRouter>
  );
}
