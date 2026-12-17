import { useCallback, useState } from 'react';

const KEY = 'psorbit-bci-ack:tier1-flagship';

function readAck(): boolean {
  try {
    return window.sessionStorage.getItem(KEY) === 'yes';
  } catch {
    // Storage can be blocked (private mode, embeds). Fall back to showing the gate.
    return false;
  }
}

/**
 * BCI Rule 36 acknowledgement, kept for the browser tab's session only,
 * so a visitor agrees once per demo session and again in a new tab.
 */
export function useDisclaimer() {
  const [acknowledged, setAcknowledged] = useState<boolean>(readAck);
  const [reviewing, setReviewing] = useState(false);

  const agree = useCallback(() => {
    try {
      window.sessionStorage.setItem(KEY, 'yes');
    } catch {
      /* ignore: the in-memory state still lets the visitor in */
    }
    setAcknowledged(true);
    setReviewing(false);
  }, []);

  const review = useCallback(() => setReviewing(true), []);
  const closeReview = useCallback(() => setReviewing(false), []);

  return {
    acknowledged,
    gateOpen: !acknowledged || reviewing,
    mode: acknowledged ? ('review' as const) : ('gate' as const),
    agree,
    review,
    closeReview,
  };
}
