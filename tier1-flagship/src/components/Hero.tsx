import { chamber, courtStrip } from '../data/chamber';
import { Portrait } from './Portrait';

interface HeroProps {
  /** Plays the one entrance sequence once the disclaimer is accepted. */
  entered: boolean;
}

export function Hero({ entered }: HeroProps) {
  const letters = chamber.shortName.toUpperCase().split('');

  return (
    <section id="top" className={`hero${entered ? ' hero--entered' : ''}`} aria-labelledby="hero-title">
      <div className="hero__engraving" aria-hidden="true" />
      <div className="wrap hero__inner">
        <p className="hero__firm">
          <Portrait variant="thumb" />
          {chamber.fullName}
          <span> {chamber.descriptor}</span>
        </p>

        <h1 id="hero-title" className="hero__name" aria-label={`${chamber.shortName} ${chamber.descriptor}`}>
          {letters.map((letter, i) => (
            <span key={i} className="hero__letter" style={{ ['--i' as string]: i }} aria-hidden="true">
              {letter}
            </span>
          ))}
        </h1>

        <div className="hero__foot">
          <p className="hero__line">{chamber.heroLine}</p>
          <dl className="hero__enrol">
            <div>
              <dt>Enrolment</dt>
              <dd>{chamber.enrolment}</dd>
            </div>
            <div>
              <dt>Bar Council</dt>
              <dd>{chamber.barCouncil}</dd>
            </div>
          </dl>
          <div className="hero__actions">
            <a className="btn btn--solid" href="#profile">
              Read the profile
            </a>
            <a className="btn btn--ghost" href="#chamber">
              Chamber address
            </a>
          </div>
        </div>
      </div>

      <div className="hero__courts">
        <ul className="wrap" aria-label="Courts of practice">
          {courtStrip.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
