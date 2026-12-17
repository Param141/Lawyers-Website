const KEY = 'psorbit-bci-ack:tier3-essentials';

function hasAgreed(): boolean {
  try {
    return window.sessionStorage.getItem(KEY) === 'yes';
  } catch {
    return false; // storage blocked: show the gate every time
  }
}

function remember(): void {
  try {
    window.sessionStorage.setItem(KEY, 'yes');
  } catch {
    /* ignore: the visitor is still let in for this page view */
  }
}

/**
 * Wires the BCI Rule 36 disclaimer <dialog>.
 * - Opens as a modal on first visit in a tab session; the page behind is inert.
 * - Escape never skips the gate; it only closes the dialog when reopened for review.
 * - Any element with [data-open-disclaimer] reopens it.
 */
export function initDisclaimer(): void {
  const dialog = document.getElementById('disclaimer') as HTMLDialogElement | null;
  if (!dialog) return;

  const agreeBtn = dialog.querySelector<HTMLButtonElement>('[data-agree]')!;
  const declineBtn = dialog.querySelector<HTMLButtonElement>('[data-decline]')!;
  const closeBtn = dialog.querySelector<HTMLButtonElement>('[data-close]')!;
  const returnBtn = dialog.querySelector<HTMLButtonElement>('[data-return]')!;
  const main = dialog.querySelector<HTMLElement>('[data-main]')!;
  const declined = dialog.querySelector<HTMLElement>('[data-declined]')!;

  let reviewing = false;

  const setMode = (review: boolean) => {
    reviewing = review;
    dialog.classList.toggle('is-review', review);
    agreeBtn.textContent = review ? 'I agree, return to site' : 'I agree & enter site';
    declineBtn.hidden = review;
    closeBtn.hidden = !review;
    main.hidden = false;
    declined.hidden = true;
  };

  const open = (review: boolean) => {
    setMode(review);
    if (!dialog.open) dialog.showModal();
    document.documentElement.classList.add('is-locked');
    agreeBtn.focus();
  };

  const close = () => {
    dialog.close();
    document.documentElement.classList.remove('is-locked');
  };

  agreeBtn.addEventListener('click', () => {
    remember();
    close();
    document.body.classList.add('is-entered');
  });

  declineBtn.addEventListener('click', () => {
    main.hidden = true;
    declined.hidden = false;
    returnBtn.focus();
  });

  returnBtn.addEventListener('click', () => {
    main.hidden = false;
    declined.hidden = true;
    agreeBtn.focus();
  });

  closeBtn.addEventListener('click', close);

  dialog.addEventListener('cancel', (event) => {
    event.preventDefault();
    if (reviewing) close();
  });

  // Browsers may ignore preventDefault on 'cancel' before any user interaction,
  // so also stop Escape at keydown and reopen if the gate closes without agreement.
  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !reviewing) event.preventDefault();
  });
  dialog.addEventListener('close', () => {
    if (!reviewing && !hasAgreed()) dialog.showModal();
    else document.documentElement.classList.remove('is-locked');
  });

  document.querySelectorAll<HTMLElement>('[data-open-disclaimer]').forEach((el) =>
    el.addEventListener('click', () => open(hasAgreed())),
  );

  if (hasAgreed()) {
    document.body.classList.add('is-entered');
  } else {
    open(false);
  }
}
