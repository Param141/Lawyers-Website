import { advocate, footer, nav } from '../data/advocate';
import { Link } from '../lib/router';

interface SiteFooterProps {
  onOpenDisclaimer: () => void;
}

export function SiteFooter({ onOpenDisclaimer }: SiteFooterProps) {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="wrap site-footer__grid">
        <div>
          <p className="site-footer__name">{advocate.name}</p>
          <p>{advocate.designation}</p>
          <p>
            Enrolment {advocate.enrolment.number}, {advocate.enrolment.council}
          </p>
        </div>

        <nav aria-label="Footer">
          <ul className="site-footer__links">
            {nav.map((n) => (
              <li key={n.path}>
                <Link to={n.path}>{n.label}</Link>
              </li>
            ))}
            <li>
              <Link to="/disclaimer">Full disclaimer</Link>
            </li>
          </ul>
        </nav>

        <div>
          <address className="site-footer__address">
            {advocate.chamber.lines.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </address>
          <button type="button" className="text-button text-button--light" onClick={onOpenDisclaimer}>
            Bar Council disclaimer
          </button>
        </div>
      </div>

      <div className="wrap site-footer__fine">
        <p>
          In accordance with Rule 36 of the Bar Council of India Rules, this website provides information only. It is not
          an advertisement or solicitation, and nothing on it is legal advice.
        </p>
        <p>{footer.placeholderNote}</p>
        <p>
          © {year} {advocate.name}. {footer.credit}
        </p>
      </div>
    </footer>
  );
}
