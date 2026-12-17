import { useState } from 'react';
import { useDisclaimer } from './lib/useDisclaimer';
import { DisclaimerGate } from './components/DisclaimerGate';
import { Header } from './components/Header';
import { MenuOverlay } from './components/MenuOverlay';
import { Hero } from './components/Hero';
import { Profile } from './components/Profile';
import { Practice } from './components/Practice';
import { Engagements } from './components/Engagements';
import { Courts } from './components/Courts';
import { Notes } from './components/Notes';
import { Chamber } from './components/Chamber';
import { Footer } from './components/Footer';

export default function App() {
  const gate = useDisclaimer();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header onOpenMenu={() => setMenuOpen(true)} menuOpen={menuOpen} />
      <MenuOverlay open={menuOpen} onClose={() => setMenuOpen(false)} />

      <main id="main">
        <Hero entered={gate.acknowledged} />
        <Profile />
        <Practice />
        <Engagements />
        <Courts />
        <Notes />
        <Chamber />
      </main>
      <Footer onOpenDisclaimer={gate.review} />

      <DisclaimerGate open={gate.gateOpen} mode={gate.mode} onAgree={gate.agree} onClose={gate.closeReview} />
    </>
  );
}
