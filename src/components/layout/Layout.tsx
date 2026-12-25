import { useEffect } from 'react';
import { Link, NavLink, Navigate, Outlet, useLocation } from 'react-router-dom';
import { getState, useAtlas } from '../../state/store';
import { displayStreak, levelInfo } from '../../gamification/xp';
import { dayKey } from '../../lib/dates';
import { Icon, LogoMark, type IconName } from '../ui/Icon';
import { flushSave } from '../../state/store';

const MAIN_NAV: { to: string; label: string; icon: IconName }[] = [
  { to: '/', label: 'Home', icon: 'home' },
  { to: '/learn', label: 'Learn', icon: 'learn' },
  { to: '/revision', label: 'Revision', icon: 'revision' },
  { to: '/achievements', label: 'Achievements', icon: 'medal' },
  { to: '/profile', label: 'Profile', icon: 'profile' },
];

const EXTRA_NAV: { to: string; label: string; icon: IconName }[] = [
  { to: '/explore', label: 'Explore', icon: 'globe' },
  { to: '/tools', label: 'Tools', icon: 'tools' },
  { to: '/studio', label: 'Content Studio', icon: 'studio' },
  { to: '/about', label: 'About', icon: 'info' },
];

/** Routes that can be opened without completing onboarding (Explore Mode, lessons, tools, About). */
function isPublicPath(path: string): boolean {
  return ['/onboarding', '/explore', '/about', '/tools', '/studio'].some((p) => path === p || path.startsWith(`${p}/`)) || path.startsWith('/learn/');
}

function useApplyDisplaySettings(): void {
  const { settings } = useAtlas();
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.reducedMotion = settings.reducedMotion ? 'true' : 'false';
    root.dataset.contrast = settings.highContrast ? 'high' : 'normal';
    root.dataset.font = settings.dyslexiaFont ? 'dyslexia' : 'default';
    root.dataset.textScale = settings.textScale;
  }, [settings.reducedMotion, settings.highContrast, settings.dyslexiaFont, settings.textScale]);
}

export function Layout() {
  const data = useAtlas();
  const location = useLocation();
  useApplyDisplaySettings();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  useEffect(() => {
    const onLeave = () => { void flushSave(); };
    window.addEventListener('beforeunload', onLeave);
    return () => window.removeEventListener('beforeunload', onLeave);
  }, []);

  const hasProfile = Boolean(data.profile);
  const publicPath = isPublicPath(location.pathname);

  if (!hasProfile && !publicPath) {
    return <Navigate to="/onboarding" replace />;
  }

  const lvl = levelInfo(data.xp);
  const streak = displayStreak(data.streak, dayKey());

  if (!hasProfile) {
    return (
      <div className="app-shell app-shell--public">
        <main className="main" id="main-content" style={{ maxWidth: 'calc(var(--maxw) + 80px)' }}>
          <header className="topbar topbar--public">
            <Link to="/explore" className="topbar__brand">
              <LogoMark size={38} /> Project Atlas
            </Link>
            <nav className="topbar__links" aria-label="Public navigation">
              <Link to="/explore">Explore</Link>
              <Link to="/tools" className="hide-mobile">Tools</Link>
              <Link to="/about" className="hide-mobile">About</Link>
              <Link to="/onboarding" className="btn btn--primary btn--small">Create my plan</Link>
            </nav>
          </header>
          <Outlet />
        </main>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <aside className="sidebar" aria-label="Main navigation">
        <Link to="/" className="sidebar__brand">
          <LogoMark size={40} /> Project Atlas
        </Link>
        <nav aria-label="Learning">
          {MAIN_NAV.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/'} className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}>
              <Icon name={item.icon} /> <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar__label">More</div>
        <nav aria-label="More">
          {EXTRA_NAV.map((item) => (
            <NavLink key={item.to} to={item.to} className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}>
              <Icon name={item.icon} size={20} /> <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar__spacer" />
        <p className="sidebar__foot">
          <strong>Small steps. Huge knowledge.</strong>
          <br />
          Free for everyone. Progress stays on this device.
        </p>
      </aside>

      <main className="main" id="main-content">
        <div className="topbar">
          <div className="hud" aria-label="Your progress">
            <NavLink to="/achievements" className="hud__chip hud__chip--xp" aria-label={`Level ${lvl.level}, ${data.xp} XP`}>
              <Icon name="star" size={16} /> Lv {lvl.level} · {data.xp} XP
            </NavLink>
            <NavLink to="/revision" className="hud__chip hud__chip--streak" aria-label={`${streak} day streak`}>
              <Icon name="flame" size={16} /> {streak} day{streak === 1 ? '' : 's'}
            </NavLink>
          </div>
        </div>
        <Outlet />
      </main>

      <nav className="mobile-nav" aria-label="Main navigation">
        {MAIN_NAV.map((item) => (
          <NavLink key={item.to} to={item.to} end={item.to === '/'} className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}>
            <Icon name={item.icon} size={21} /> <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
}

export function useCurrentTutorGreeting(): string {
  const tutorId = getState().profile?.subjects[0]?.subjectId;
  return tutorId ?? 'tavi';
}
