import { useState } from 'react';
import { notes, notesDisclaimer } from '../data/chamber';
import { ChevronIcon } from './Icons';

export function Notes() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section id="notes" className="section notes" aria-labelledby="notes-title">
      <div className="wrap">
        <div className="section__head">
          <h2 id="notes-title" className="section__title">
            Legal notes
          </h2>
          <p className="section__lede">{notesDisclaimer}</p>
        </div>

        <ul className="notes__list">
          {notes.map((note) => {
            const isOpen = openId === note.id;
            const bodyId = `note-${note.id}`;
            return (
              <li key={note.id} className={`note${isOpen ? ' note--open' : ''}`}>
                <article>
                  <p className="note__meta">
                    <span>{note.topic}</span>
                    <time>{note.date}</time>
                    <span>{note.readMinutes} min read</span>
                  </p>
                  <h3 className="note__title">{note.title}</h3>
                  <p className="note__summary">{note.summary}</p>
                  <button
                    type="button"
                    className="note__toggle"
                    aria-expanded={isOpen}
                    aria-controls={bodyId}
                    onClick={() => setOpenId(isOpen ? null : note.id)}
                  >
                    {isOpen ? 'Close note' : 'Read note'}
                    <ChevronIcon />
                  </button>
                  <div id={bodyId} className="note__body" hidden={!isOpen}>
                    {note.body.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                    <p className="fine">This note is general information, not legal advice.</p>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
