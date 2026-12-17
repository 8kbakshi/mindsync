import { useEffect, useRef } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BarChart3, BookOpen, CheckSquare, Home, Sun } from 'lucide-react';
import AnimatedBrand from './AnimatedBrand';
import Toast from './Toast';
import Kawaii from './Kawaii';
import PageDecor from './PageDecor';

gsap.registerPlugin(ScrollTrigger);

const NAV_ITEMS = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/today', label: 'Today', icon: Sun },
  { to: '/habits', label: 'Habits', icon: CheckSquare },
  { to: '/notes', label: 'Notes', icon: BookOpen },
  { to: '/progress', label: 'Progress', icon: BarChart3 },
];

const AppShell = ({ syncStatus, toast, children }) => {
  const barRef = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bar,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.2,
          },
        }
      );
    });

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [pathname]);

  return (
    <div className={`ms-app pg-${pathname.slice(1) || 'home'}`}>
      <header className="ms-topbar">
        <div className="ms-topbar-inner">
          <AnimatedBrand />

          <nav className="ms-nav" aria-label="Workspace sections">
            {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `ms-nav-link ${isActive ? 'is-active' : ''}`
                }
              >
                <Icon size={15} />
                <span>{label}</span>
              </NavLink>
            ))}
          </nav>

          <div className="ms-sync-pill" title="Workspace sync status">
            <span
              className={`ms-sync-dot ${
                syncStatus === 'online'
                  ? 'is-online'
                  : syncStatus === 'offline'
                    ? 'is-offline'
                    : ''
              }`}
            />
            <span>
              {syncStatus === 'online'
                ? 'Synced'
                : syncStatus === 'offline'
                  ? 'Offline'
                  : 'Connecting'}
            </span>
          </div>
        </div>
        <div ref={barRef} className="ms-scroll-progress" aria-hidden="true" />
      </header>

      <main className="ms-main">
        <PageDecor page={pathname.slice(1) || 'home'} />
        {children}
      </main>

      <footer className="ms-footer">
        <span>Mind Sync</span>
        <span>Quiet daily habits &amp; notes</span>
      </footer>

      <Toast toast={toast} />
      <Kawaii />
    </div>
  );
};

export default AppShell;
