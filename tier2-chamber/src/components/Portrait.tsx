import { useState } from 'react';
import { portrait } from '../data/advocate';

interface PortraitProps {
  /** 'intro' sits beside the name on Overview; 'aside' heads the Profile sidebar. */
  variant: 'intro' | 'aside';
}

/**
 * Advocate portrait in a white mat with a hairline frame, like a framed
 * enrolment certificate. Renders nothing if the image fails to load.
 */
export function Portrait({ variant }: PortraitProps) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;

  return (
    <figure className={`portrait portrait--${variant}`}>
      <div className="portrait__mat">
        <img
          className="portrait__img"
          src={portrait.src}
          alt={portrait.alt}
          width={900}
          height={1200}
          decoding="async"
          loading={variant === 'intro' ? 'eager' : 'lazy'}
          onError={() => setFailed(true)}
        />
      </div>
      <figcaption className="portrait__caption">
        {portrait.caption}
        <span>{portrait.credit}</span>
      </figcaption>
    </figure>
  );
}
