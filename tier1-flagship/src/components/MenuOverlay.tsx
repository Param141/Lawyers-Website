import { useEffect, useRef, type MouseEvent } from 'react';
import { chamber, navSections } from '../data/chamber';
import { CloseIcon, MailIcon, PhoneIcon, PinIcon, ClockIcon } from './Icons';

interface MenuOverlayProps {
  open: boolean;
  onClose: () => void;
}

/** Full-screen section index, opened from the header "Menu" button. */
export function MenuOverlay({ open, onClose }: MenuOverlayProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const pendingTarget = useRef<string | null>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      document.documentElement.classList.add('is-locked');
    } else if (!open && dialog.open) {
      dialog.close();
      document.documentElement.classList.remove('is-locked');
      // Scroll only after the lock is released, or the page cannot move.
      const id = pendingTarget.current;
      pendingTarget.current = null;
      if (id) {
        document.getElementById(id)?.scrollIntoView();
        history.replaceState(null, '', `#${id}`);
      }
    }
  }, [open]);

  const go = (id: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    pendingTarget.current = id;
    onClose();
  };

  return (
    <dialog
      ref={ref}
      className="menu"
      aria-label="Site sections"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
    >
      <div className="menu__inner wrap">
        <div className="menu__bar">
          <span className="menu__word">
            {chamber.shortName} <span>{chamber.descriptor}</span>
          </span>
          <button type="button" className="header__menu" onClick={onClose}>
            Close <CloseIcon />
          </button>
        </div>

        <div className="menu__grid">
          <nav aria-label="Sections">
            <ul className="menu__list">
              {navSections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} onClick={go(s.id)}>
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <aside className="menu__card" aria-label="Chamber address">
            <h2 className="menu__card-title">{chamber.fullName}</h2>
            <ul className="contact-list">
              <li>
                <PinIcon />
                <span>{chamber.address.join(', ')}</span>
              </li>
              <li>
                <PhoneIcon />
                <a href={`tel:${chamber.phone.replace(/\s/g, '')}`}>{chamber.phone}</a>
              </li>
              <li>
                <MailIcon />
                <a href={`mailto:${chamber.email}`}>{chamber.email}</a>
              </li>
              <li>
                <ClockIcon />
                <span>{chamber.hours}</span>
              </li>
            </ul>
          </aside>
        </div>
      </div>
    </dialog>
  );
}
