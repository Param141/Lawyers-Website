import { notes } from '../data/advocate';
import { Link } from '../lib/router';
import { PageHeader } from '../components/PageHeader';

export function Notes() {
  return (
    <>
      <PageHeader
        title="Legal notes"
        lede="Short notes on points of law that come up in the practice. They are general information, not legal advice."
        crumbs={[{ label: 'Legal notes' }]}
      />
      <div className="wrap page">
        <ul className="note-index">
          {notes.map((n) => (
            <li key={n.slug}>
              <div className="note-index__meta">
                <span className="note-cards__cat">{n.category}</span>
                <time>{n.date}</time>
              </div>
              <div>
                <h2 className="h3">
                  <Link to={`/notes/${n.slug}`}>{n.title}</Link>
                </h2>
                <p>{n.summary}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
