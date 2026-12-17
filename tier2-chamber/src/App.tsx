import { useEffect, useRef } from 'react';
import { advocate, nav, notes } from './data/advocate';
import { useRoute } from './lib/router';
import { useDisclaimer } from './lib/useDisclaimer';
import { DisclaimerGate } from './components/DisclaimerGate';
import { SiteHeader } from './components/SiteHeader';
import { SiteFooter } from './components/SiteFooter';
import { Overview } from './pages/Overview';
import { Profile } from './pages/Profile';
import { Practice } from './pages/Practice';
import { Matters } from './pages/Matters';
import { Notes } from './pages/Notes';
import { NoteDetail } from './pages/NoteDetail';
import { Contact } from './pages/Contact';
import { DisclaimerPage } from './pages/DisclaimerPage';
import { NotFound } from './pages/NotFound';

function renderPage(path: string) {
  if (path === '/') return <Overview />;
  if (path === '/profile') return <Profile />;
  if (path === '/practice') return <Practice />;
  if (path === '/matters') return <Matters />;
  if (path === '/notes') return <Notes />;
  if (path.startsWith('/notes/')) return <NoteDetail slug={path.slice('/notes/'.length)} />;
  if (path === '/contact') return <Contact />;
  if (path === '/disclaimer') return <DisclaimerPage />;
  return <NotFound />;
}

function pageTitle(path: string): string {
  const navItem = nav.find((n) => n.path === path && n.path !== '/');
  if (navItem) return navItem.label;
  if (path.startsWith('/notes/')) return notes.find((n) => `/notes/${n.slug}` === path)?.title ?? 'Legal notes';
  if (path === '/disclaimer') return 'Disclaimer';
  return '';
}

export default function App() {
  const path = useRoute();
  const gate = useDisclaimer();
  const first = useRef(true);

  // On page change: update the title, scroll to top, and move focus to the new heading.
  useEffect(() => {
    const t = pageTitle(path);
    document.title = `${t ? `${t} | ` : ''}${advocate.name} | Demo by PS Orbit Studio`;
    if (first.current) {
      first.current = false;
      return;
    }
    window.scrollTo(0, 0);
    document.querySelector<HTMLElement>('main h1')?.focus({ preventScroll: true });
  }, [path]);

  return (
    <>
      <a className="skip-link" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus(); }}>
        Skip to content
      </a>
      <SiteHeader path={path} />
      <main id="main" tabIndex={-1}>
        {renderPage(path)}
      </main>
      <SiteFooter onOpenDisclaimer={gate.review} />
      <DisclaimerGate open={gate.gateOpen} mode={gate.mode} onAgree={gate.agree} onClose={gate.closeReview} />
    </>
  );
}
