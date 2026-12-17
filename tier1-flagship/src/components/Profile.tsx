import { chamber, members, philosophy, timeline } from '../data/chamber';
import { Portrait } from './Portrait';

export function Profile() {
  return (
    <section id="profile" className="section profile" aria-labelledby="profile-title">
      <div className="wrap">
        <h2 id="profile-title" className="section__title">
          Profile
        </h2>

        <div className="profile__grid">
          <Portrait variant="plate" />

          <div className="profile__text">
            <blockquote className="profile__quote">
              <p>{philosophy.quote}</p>
            </blockquote>
            {philosophy.paragraphs.map((p) => (
              <p key={p} className="profile__para">
                {p}
              </p>
            ))}
          </div>
        </div>

        <div className="profile__lower">
          <div>
            <h3 className="sub-title">Education and Bar</h3>
            <ol className="timeline">
              {timeline.map((t) => (
                <li key={`${t.year}-${t.title}`}>
                  <span className="timeline__year">{t.year}</span>
                  <div>
                    <strong>{t.title}</strong>
                    <p>{t.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h3 className="sub-title">Advocates in chambers</h3>
            <table className="roll">
              <caption className="visually-hidden">Advocates in chambers and their enrolment numbers</caption>
              <thead>
                <tr>
                  <th scope="col">Advocate</th>
                  <th scope="col">Enrolment</th>
                </tr>
              </thead>
              <tbody>
                {members.map((m) => (
                  <tr key={m.name}>
                    <th scope="row">
                      {m.name}
                      <span>{m.role}</span>
                    </th>
                    <td>{m.enrolment}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="fine">Enrolled with the {chamber.barCouncil}.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
