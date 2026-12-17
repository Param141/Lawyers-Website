import { useEffect, useState } from 'react';
import { chamber } from '../data/chamber';
import { Seal } from './Seal';
import { MenuIcon } from './Icons';

interface HeaderProps {
  onOpenMenu: () => void;
  menuOpen: boolean;
}

export function Header({ onOpenMenu, menuOpen }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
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
    </header>
  );
}
