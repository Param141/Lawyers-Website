import { useState } from 'react';
import { chamber, portrait } from '../data/chamber';
import { Seal } from './Seal';

interface PortraitProps {
  variant: 'plate' | 'thumb';
}

/**
 * Advocate portrait in a brass frame. Loads public/assets/portrait.webp;
 * if the file is missing or fails to load, the engraved seal stands in.
 */
export function Portrait({ variant }: PortraitProps) {
  const [failed, setFailed] = useState(false);

  const face = failed ? (
    <Seal initials={chamber.initials} size={variant === 'plate' ? 180 : 40} className="portrait__seal" />
  ) : (
    <img
      className="portrait__img"
      src={portrait.src}
      alt={variant === 'plate' ? portrait.alt : ''}
      width={900}
      height={1200}
      loading={variant === 'plate' ? 'lazy' : 'eager'}
      decoding="async"
      onError={() => setFailed(true)}
    />
  );

  if (variant === 'thumb') {
    return (
      <span className={`portrait portrait--thumb${failed ? ' is-empty' : ''}`} aria-hidden="true">
        {face}
      </span>
    );
  }

  return (
    <figure className={`portrait portrait--plate${failed ? ' is-empty' : ''}`}>
      <div className="portrait__frame">{face}</div>
      <figcaption className="portrait__caption">
        <strong>{portrait.caption}</strong>
        {!failed && <span>{portrait.credit}</span>}
      </figcaption>
    </figure>
  );
}
