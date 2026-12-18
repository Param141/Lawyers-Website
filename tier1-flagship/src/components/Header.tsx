import { useEffect, useState } from 'react';
import { chamber, navSections } from '../data/chamber';
import { Seal } from './Seal';
import { MenuIcon } from './Icons';

interface HeaderProps {
  onOpenMenu: () => void;
  menuOpen: boolean;
}

export function Header({ onOpenMenu, menuOpen }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Mark the section currently in the upper part of the viewport.
  useEffect(() => {
    const sections = navSections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: '-30% 0px -60% 0px' },
    );
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header className={`header${scrolled ? ' header--solid' : ''}`}>
      <div className="header__inner wrap">
        <a className="header__brand" href="#top" aria-label={`${chamber.fullName}, back to top`}>
          <Seal initials={chamber.initials} size={40} className="header__seal" />
          <span className="header__word">
            {chamber.shortName} <span>{chamber.descriptor}</span>
          </span>
        </a>

        <div className="header__end">
          <nav className="header__nav" aria-label="Sections">
            <ul>
              {navSections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} aria-current={active === s.id ? 'location' : undefined}>
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <button
            type="button"
            className="header__menu"
            onClick={onOpenMenu}
            aria-haspopup="dialog"
            aria-expanded={menuOpen}
          >
            Menu <MenuIcon />
          </button>
        </div>
      </div>
    </header>
  );
}
