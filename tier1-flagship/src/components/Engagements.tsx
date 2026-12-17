import { engagementNote, engagements } from '../data/chamber';

export function Engagements() {
  return (
    <section id="engagements" className="section engagements" aria-labelledby="engagements-title">
      <div className="wrap">
        <div className="section__head">
          <h2 id="engagements-title" className="section__title">
            Areas of engagement
          </h2>
          <p className="section__lede">{engagementNote}</p>
        </div>

        <div className="table-scroll" tabIndex={0} role="region" aria-labelledby="engagements-title">
          <table className="ledger">
            <thead>
              <tr>
                <th scope="col">Kind of matter</th>
                <th scope="col">Forum</th>
                <th scope="col">Stage</th>
              </tr>
            </thead>
            <tbody>
              {engagements.map((e) => (
                <tr key={e.matter}>
                  <th scope="row">{e.matter}</th>
                  <td>{e.forum}</td>
                  <td>{e.stage}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
