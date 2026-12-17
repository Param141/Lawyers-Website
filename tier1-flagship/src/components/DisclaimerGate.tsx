import { useEffect, useId, useRef, useState, type KeyboardEvent, type SyntheticEvent } from 'react';
import { disclaimer, chamber } from '../data/chamber';
import { Seal } from './Seal';
import { CloseIcon } from './Icons';

interface DisclaimerGateProps {
  open: boolean;
  /** 'gate' blocks the site until agreed; 'review' is reopened from the footer. */
  mode: 'gate' | 'review';
  onAgree: () => void;
  onClose: () => void;
}

/**
 * Bar Council of India Rule 36 disclaimer.
 * Uses a native modal <dialog>: the rest of the page becomes inert and
 * focus stays inside it. In gate mode, Escape does not dismiss it.
 */
export function DisclaimerGate({ open, mode, onAgree, onClose }: DisclaimerGateProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const [showFull, setShowFull] = useState(false);
  const [declined, setDeclined] = useState(false);
  const titleId = useId();
  const descId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      setDeclined(false);
      dialog.showModal();
      document.documentElement.classList.add('is-locked');
    } else if (!open && dialog.open) {
      dialog.close();
      document.documentElement.classList.remove('is-locked');
    }
  }, [open]);

  const handleCancel = (event: SyntheticEvent<HTMLDialogElement>) => {
    // Escape key: never skips the gate; closes only when reviewing.
    event.preventDefault();
    if (mode === 'review') onClose();
  };

  // Browsers may ignore preventDefault on 'cancel' before any user interaction,
  // so also stop Escape at keydown, and reopen if the gate closes without agreement.
  const handleKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key === 'Escape' && mode === 'gate') event.preventDefault();
  };
  const handleClose = () => {
    if (mode === 'gate' && open) {
      ref.current?.showModal();
      return;
    }
    // Closed natively (for example by Escape while reviewing): keep state in step.
    document.documentElement.classList.remove('is-locked');
    if (open) onClose();
  };

  return (
    <dialog
      ref={ref}
      className="gate"
      aria-labelledby={titleId}
      aria-describedby={descId}
      onCancel={handleCancel}
      onKeyDown={handleKeyDown}
      onClose={handleClose}
    >
      <div className="gate__panel">
        {mode === 'review' && (
          <button type="button" className="gate__close" onClick={onClose} aria-label="Close disclaimer">
            <CloseIcon />
          </button>
        )}

        <div className="gate__head">
          <Seal initials={chamber.initials} size={52} className="gate__seal" />
          <div>
            <p className="gate__org">{chamber.fullName}</p>
            <h2 id={titleId} className="gate__title">
              {disclaimer.title}
            </h2>
          </div>
        </div>

        {declined ? (
          <div className="gate__declined" role="status">
            <p>
              You have chosen not to accept the disclaimer, so the website will stay closed. You can close this tab,
              or return to the disclaimer if you change your mind.
            </p>
            <button type="button" className="btn btn--ghost" onClick={() => setDeclined(false)}>
              Return to disclaimer
            </button>
          </div>
        ) : (
          <>
            <div id={descId} className="gate__body">
              <p className="gate__intro">{disclaimer.intro}</p>
              <ol className="gate__points">
                {disclaimer.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ol>

              <button
                type="button"
                className="gate__more"
                aria-expanded={showFull}
                aria-controls={`${descId}-full`}
                onClick={() => setShowFull((v) => !v)}
              >
                {showFull ? 'Hide full disclaimer' : 'Read full disclaimer'}
              </button>
              <div id={`${descId}-full`} className="gate__full" hidden={!showFull}>
                {disclaimer.full.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>

              <p className="gate__demo">{disclaimer.demoNote}</p>
            </div>

            <div className="gate__actions">
              <button type="button" className="btn btn--solid" onClick={onAgree} autoFocus>
                {mode === 'gate' ? 'I agree & enter site' : 'I agree, return to site'}
              </button>
              {mode === 'gate' && (
                <button type="button" className="btn btn--quiet" onClick={() => setDeclined(true)}>
                  I do not agree
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}
