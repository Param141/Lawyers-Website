import { practiceAreas } from '../data/chamber';
import { CheckIcon } from './Icons';

export function Practice() {
  return (
    <section id="practice" className="section practice" aria-labelledby="practice-title">
      <div className="wrap">
        <div className="section__head">
          <h2 id="practice-title" className="section__title">
            Practice areas
          </h2>
          <p className="section__lede">
            Each area is listed with the forum where the chambers most often appears in it.
          </p>
        </div>

        <ul className="practice__list">
          {practiceAreas.map((area) => (
            <li key={area.id} className="practice__row">
              <p className="practice__forum">{area.forum}</p>
              <div className="practice__main">
                <h3 className="practice__title">{area.title}</h3>
                <p className="practice__summary">{area.summary}</p>
                <ul className="practice__work">
                  {area.work.map((w) => (
                    <li key={w}>
                      <CheckIcon width={18} height={18} />
                      {w}
                    </li>
                  ))}
                </ul>
              </div>
              <ul className="practice__statutes" aria-label="Statutes">
                {area.statutes.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
