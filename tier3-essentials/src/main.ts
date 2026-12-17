import '@fontsource-variable/literata';
import '@fontsource-variable/atkinson-hyperlegible-next';
import './styles/tokens.css';
import './styles/base.css';
import './styles/sections.css';
import { header, hero, background, enrolment, practice, infoNotes, chamber } from './components/sections';
import { footer, disclaimerDialog } from './components/chrome';
import { initDisclaimer } from './lib/disclaimer';

const app = document.getElementById('app')!;

app.innerHTML = `
  <a class="skip-link" href="#main">Skip to content</a>
  ${header()}
  <main id="main">
    ${hero()}
    ${background()}
    ${enrolment()}
    ${practice()}
    ${infoNotes()}
    ${chamber()}
  </main>
  ${footer()}
  ${disclaimerDialog()}
`;

initDisclaimer();

// Highlight the section currently in view in the header navigation.
const links = new Map(
  Array.from(document.querySelectorAll<HTMLAnchorElement>('.site-nav a')).map((a) => [a.hash.slice(1), a]),
);
const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      links.forEach((a) => a.removeAttribute('aria-current'));
      links.get(entry.target.id)?.setAttribute('aria-current', 'location');
    }
  },
  { rootMargin: '-40% 0px -55% 0px' },
);
links.forEach((_, id) => {
  const section = document.getElementById(id);
  if (section) observer.observe(section);
});
