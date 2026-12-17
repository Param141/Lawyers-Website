import { chamber } from '../data/chamber';
import { ClockIcon, MailIcon, PhoneIcon } from './Icons';

export function Chamber() {
  return (
    <section id="chamber" className="section chamber" aria-labelledby="chamber-title">
      <div className="wrap chamber__grid">
        <div>
          <h2 id="chamber-title" className="section__title">
            Chamber &amp; contact
          </h2>
          <address className="chamber__address">
            {chamber.address.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </address>
          <ul className="contact-list contact-list--large">
            <li>
              <PhoneIcon />
              <a href={`tel:${chamber.phone.replace(/\s/g, '')}`}>{chamber.phone}</a>
            </li>
            <li>
              <MailIcon />
              <a href={`mailto:${chamber.email}`}>{chamber.email}</a>
            </li>
            <li>
              <ClockIcon />
              <span>{chamber.hours}</span>
            </li>
          </ul>
          <p className="fine chamber__note">{chamber.noBriefsNote}</p>
        </div>

        <div className="nameplate" aria-hidden="true">
          <span className="nameplate__screw" />
          <span className="nameplate__screw" />
          <span className="nameplate__screw" />
          <span className="nameplate__screw" />
          <p className="nameplate__no">Chamber 14</p>
          <p className="nameplate__name">{chamber.advocate}</p>
          <p className="nameplate__sub">&amp; Associates, Advocates</p>
        </div>
      </div>
    </section>
  );
}
