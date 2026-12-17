import { advocate, focus, notes, practiceAreas, steps } from '../data/advocate';
import { Link } from '../lib/router';
import { EnrolmentCard } from '../components/EnrolmentCard';
import { Portrait } from '../components/Portrait';

export function Overview() {
  return (
    <>
      <section className="intro">
        <div className="wrap intro__grid">
          <Portrait variant="intro" />
          <div className="intro__text">
            <span className="tape tape--tall" aria-hidden="true" />
            <p className="intro__designation">{advocate.designation}</p>
            <h1 className="intro__name" tabIndex={-1}>
              {advocate.shortName}
            </h1>
            <p className="intro__tagline">{advocate.tagline}</p>
            <div className="intro__actions">
              <Link to="/profile" className="btn btn--primary">
                Read the profile
              </Link>
              <Link to="/practice" className="btn btn--outline">
                See practice areas
              </Link>
            </div>
          </div>
          <EnrolmentCard />
        </div>
      </section>

      <section className="band" aria-labelledby="ov-practice">
        <div className="wrap">
          <div className="band__head">
            <h2 id="ov-practice" className="h2">
              Practice areas
            </h2>
            <Link to="/practice" className="more-link">
              All practice areas
            </Link>
          </div>
          <ul className="area-grid">
            {practiceAreas.map((a) => (
              <li key={a.slug}>
                <h3>{a.title}</h3>
                <p className="area-grid__forum">{a.forums.join('; ')}</p>
                <p>{a.summary}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band band--tint" aria-labelledby="ov-focus">
        <div className="wrap split">
          <div>
            <h2 id="ov-focus" className="h2">
              Focus of the practice
            </h2>
            <p className="muted">Where most of the chamber’s time goes.</p>
            <Link to="/matters" className="more-link">
              Notable matters
            </Link>
          </div>
          <ul className="focus-list">
            {focus.map((f) => (
              <li key={f.title}>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band" aria-labelledby="ov-steps">
        <div className="wrap">
          <h2 id="ov-steps" className="h2">
            How the chamber works
          </h2>
          <ol className="steps">
            {steps.map((s, i) => (
              <li key={s.title}>
                <span className="steps__n" aria-hidden="true">
                  {i + 1}
                </span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band band--tint" aria-labelledby="ov-notes">
        <div className="wrap">
          <div className="band__head">
            <h2 id="ov-notes" className="h2">
              Legal notes
            </h2>
            <Link to="/notes" className="more-link">
              All legal notes
            </Link>
          </div>
          <ul className="note-cards">
            {notes.slice(0, 3).map((n) => (
              <li key={n.slug}>
                <p className="note-cards__cat">{n.category}</p>
                <h3>
                  <Link to={`/notes/${n.slug}`}>{n.title}</Link>
                </h3>
                <p>{n.summary}</p>
                <time>{n.date}</time>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band" aria-labelledby="ov-contact">
        <div className="wrap contact-strip">
          <div>
            <h2 id="ov-contact" className="h2">
              Chamber
            </h2>
            <address>
              {advocate.chamber.lines.map((l) => (
                <span key={l}>{l}</span>
              ))}
            </address>
          </div>
          <Link to="/contact" className="btn btn--outline">
            Chamber contact and hours
          </Link>
        </div>
      </section>
    </>
  );
}
