import { chamber, footer } from '../data/chamber';

interface FooterProps {
  onOpenDisclaimer: () => void;
}

export function Footer({ onOpenDisclaimer }: FooterProps) {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="wrap">
        <p className="footer__mark" aria-hidden="true">
          {chamber.shortName}
        </p>

        <div className="footer__row">
          <button type="button" className="footer__disclaimer" onClick={onOpenDisclaimer}>
            Bar Council disclaimer
          </button>
          <a className="footer__top" href="#top">
            Back to top
          </a>
        </div>

        <div className="footer__fine">
          <p>
            In accordance with Rule 36 of the Bar Council of India Rules, this website is for information only and is not
            an advertisement or solicitation.
          </p>
          <p>{footer.placeholderNote}</p>
          <p>
            © {year} {chamber.fullName}. {footer.credit}
          </p>
        </div>
      </div>
    </footer>
  );
}
