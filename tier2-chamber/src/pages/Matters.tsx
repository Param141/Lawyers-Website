import { useMemo, useState } from 'react';
import { focus, matters, mattersIntro } from '../data/advocate';
import { PageHeader } from '../components/PageHeader';

export function Matters() {
  const areas = useMemo(() => ['All', ...Array.from(new Set(matters.map((m) => m.area)))], []);
  const [area, setArea] = useState('All');
  const shown = area === 'All' ? matters : matters.filter((m) => m.area === area);

  return (
    <>
      <PageHeader title="Notable matters" lede={mattersIntro} crumbs={[{ label: 'Notable matters' }]} />
      <div className="wrap page">
        <section aria-labelledby="focus-title" className="matters-focus">
          <h2 id="focus-title" className="h3">
            Focus of the practice
          </h2>
          <ul className="focus-list focus-list--row">
            {focus.map((f) => (
              <li key={f.title}>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <div className="filter" role="group" aria-label="Filter matters by area">
          {areas.map((a) => (
            <button key={a} type="button" aria-pressed={area === a} onClick={() => setArea(a)}>
              {a}
            </button>
          ))}
        </div>

        <p className="visually-hidden" aria-live="polite">
          Showing {shown.length} {shown.length === 1 ? 'matter' : 'matters'}
        </p>

        <ul className="matter-list">
          {shown.map((m) => (
            <li key={m.reference} className="matter">
              <div className="matter__ref">
                <span className="record__mono">{m.reference}</span>
                <span>{m.forum}</span>
              </div>
              <div>
                <p className="matter__issue">{m.issue}</p>
                <p className="matter__meta">
                  <span className="pill">{m.area}</span>
                  {m.role}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
