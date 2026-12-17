import { advocate, notes } from '../data/advocate';
import { Link } from '../lib/router';
import { PageHeader } from '../components/PageHeader';
import { NotFound } from './NotFound';

interface NoteDetailProps {
  slug: string;
}

export function NoteDetail({ slug }: NoteDetailProps) {
  const index = notes.findIndex((n) => n.slug === slug);
  if (index === -1) return <NotFound />;
  const note = notes[index];
  const next = notes[index + 1];

  return (
    <>
      <PageHeader
        title={note.title}
        lede={`${note.category}, ${note.date}`}
        crumbs={[{ label: 'Legal notes', to: '/notes' }, { label: note.title }]}
      />
      <article className="wrap page">
        <div className="prose prose--article">
          {note.body.map((b, i) => (
            <section key={i}>
              {b.heading && <h2 className="h3">{b.heading}</h2>}
              <p>{b.text}</p>
            </section>
          ))}
          <p className="notice">
            This note is general information on the law as of {note.date}. It is not legal advice, and reading it does
            not create an advocate-client relationship with {advocate.name}.
          </p>
          <div className="note-nav">
            <Link to="/notes" className="more-link more-link--back">
              All legal notes
            </Link>
            {next && (
              <Link to={`/notes/${next.slug}`} className="more-link">
                Next: {next.title}
              </Link>
            )}
          </div>
        </div>
      </article>
    </>
  );
}
