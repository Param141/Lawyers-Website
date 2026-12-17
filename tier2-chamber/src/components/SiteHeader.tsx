import { useEffect, useState } from 'react';
import { advocate, nav } from '../data/advocate';
import { Link } from '../lib/router';
import { CloseIcon, MenuIcon } from './Icons';

interface SiteHeaderProps {
  path: string;
}

function isActive(item: string, path: string) {
  return item === '/' ? path === '/' : path === item || path.startsWith(`${item}/`);
}

export function SiteHeader({ path }: SiteHeaderProps) {
  const [open, setOpen] = useState(false);

  // Close the mobile menu whenever the page changes.
  useEffect(() => setOpen(false), [path]);

  return (
    <header className="site-header">
      <div className="utility">
        <div className="wrap utility__inner">
          <span>
            Enrolment {advocate.enrolment.number}, {advocate.enrolment.council}
          </span>
          <span className="utility__hours">Chamber hours by appointment</span>
        </div>
      </div>

      <div className="wrap site-header__main">
        <Link to="/" className="brand">
          <span className="brand__mark" aria-hidden="true">
            {advocate.initials}
          </span>
          <span className="brand__text">
            <strong>{advocate.name}</strong>
            <span>{advocate.designation}</span>
          </span>
        </Link>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="primary-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
          <span>{open ? 'Close' : 'Menu'}</span>
        </button>

        <nav id="primary-nav" className={`primary-nav${open ? ' is-open' : ''}`} aria-label="Primary">
          <ul>
            {nav.map((item) => {
              const active = isActive(item.path, path);
              return (
                <li key={item.path}>
                  <Link to={item.path} aria-current={active ? 'page' : undefined}>
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
