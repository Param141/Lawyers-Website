import { courts } from '../data/chamber';

export function Courts() {
  return (
    <section id="courts" className="section courts" aria-labelledby="courts-title">
      <div className="wrap">
        <h2 id="courts-title" className="section__title">
          Courts of practice
        </h2>
        <ul className="courts__grid">
          {courts.map((c) => (
            <li key={c.name}>
              <h3>{c.name}</h3>
              <p>{c.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
