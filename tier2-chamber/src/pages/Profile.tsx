import { advocate } from '../data/advocate';
import { PageHeader } from '../components/PageHeader';
import { EnrolmentCard } from '../components/EnrolmentCard';
import { Portrait } from '../components/Portrait';

export function Profile() {
  return (
    <>
      <PageHeader title="Profile" lede={advocate.designation} crumbs={[{ label: 'Profile' }]} />
      <div className="wrap page split split--wide">
        <div className="prose">
          {advocate.bio.map((p) => (
            <p key={p}>{p}</p>
          ))}

          <h2 className="h3">Education</h2>
          <table className="table">
            <thead>
              <tr>
                <th scope="col">Qualification</th>
                <th scope="col">Institution</th>
                <th scope="col">Year</th>
              </tr>
            </thead>
            <tbody>
              {advocate.education.map((e) => (
                <tr key={e.degree}>
                  <th scope="row">{e.degree}</th>
                  <td>{e.place}</td>
                  <td>{e.year}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h2 className="h3">Memberships</h2>
          <ul className="bullets">
            {advocate.memberships.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </div>
        <aside className="profile-aside">
          <Portrait variant="aside" />
          <EnrolmentCard />
        </aside>
      </div>
    </>
  );
}
