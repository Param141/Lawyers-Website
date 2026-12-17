import { advocate } from '../data/advocate';
import { PageHeader } from '../components/PageHeader';
import { ClockIcon, MailIcon, PhoneIcon, PinIcon } from '../components/Icons';

export function Contact() {
  const c = advocate.chamber;
  return (
    <>
      <PageHeader
        title="Chamber contact"
        lede="Meetings are by prior appointment only. The chamber does not accept briefs or instructions through this website."
        crumbs={[{ label: 'Chamber contact' }]}
      />
      <div className="wrap page split">
        <section aria-labelledby="addr-title" className="contact-block">
          <h2 id="addr-title" className="h3">
            <PinIcon /> Chamber address
          </h2>
          <address>
            {c.lines.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </address>
          <p className="muted">{c.directions}</p>
        </section>

        <div className="contact-stack">
          <section aria-labelledby="reach-title" className="contact-block">
            <h2 id="reach-title" className="h3">
              <PhoneIcon /> Telephone and email
            </h2>
            <p>
              <a href={`tel:${c.phone.replace(/\s/g, '')}`}>{c.phone}</a>
            </p>
            <p>
              <MailIcon className="inline-icon" />{' '}
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
          </section>

          <section aria-labelledby="hours-title" className="contact-block">
            <h2 id="hours-title" className="h3">
              <ClockIcon /> Chamber hours
            </h2>
            <table className="table table--compact">
              <tbody>
                {c.hours.map((h) => (
                  <tr key={h.days}>
                    <th scope="row">{h.days}</th>
                    <td>{h.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <p className="notice">
            Information sent to the chamber before an advocate-client relationship is formally established is not treated
            as confidential or privileged.
          </p>
        </div>
      </div>
    </>
  );
}
