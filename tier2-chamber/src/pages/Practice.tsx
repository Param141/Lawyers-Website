import { practiceAreas } from '../data/advocate';
import { PageHeader } from '../components/PageHeader';

export function Practice() {
  return (
    <>
      <PageHeader
        title="Practice areas"
        lede="Each area lists the courts and tribunals where the chamber appears in it, and the main statutes involved."
        crumbs={[{ label: 'Practice areas' }]}
      />
      <div className="wrap page">
        <nav className="toc" aria-label="Practice areas on this page">
          <ul>
            {practiceAreas.map((a) => (
              <li key={a.slug}>
                <button
                  type="button"
                  onClick={() => document.getElementById(`area-${a.slug}`)?.scrollIntoView({ behavior: 'smooth' })}
                >
                  {a.title}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="area-list">
          {practiceAreas.map((a) => (
            <article key={a.slug} id={`area-${a.slug}`} className="area">
              <h2 className="h2">{a.title}</h2>
              <p className="area__summary">{a.summary}</p>
              <div className="area__cols">
                <div>
                  <h3 className="label">Courts and tribunals</h3>
                  <ul className="bullets">
                    {a.forums.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="label">Work includes</h3>
                  <ul className="bullets">
                    {a.covers.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="label">Statutes</h3>
                  <ul className="bullets">
                    {a.statutes.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
