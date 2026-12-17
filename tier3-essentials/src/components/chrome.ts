import { advocate, disclaimer, footer as footerData, nav } from '../data/advocate';
import { each, esc } from '../lib/html';
import { icons } from './icons';

export function footer(): string {
  const year = new Date().getFullYear();
  return `<footer class="site-footer">
  <div class="wrap site-footer__grid">
    <div>
      <p class="site-footer__name">${esc(advocate.name)}</p>
      <p>${esc(advocate.designation)}</p>
      <p>Enrolment ${esc(advocate.enrolment.number)}, ${esc(advocate.enrolment.council)}</p>
    </div>
    <ul class="site-footer__links">
      ${each(nav, (n) => `<li><a href="#${n.id}">${esc(n.label)}</a></li>`)}
      <li><button type="button" class="link-button" data-open-disclaimer>Bar Council disclaimer</button></li>
    </ul>
  </div>
  <div class="wrap site-footer__fine">
    <p>In accordance with Rule 36 of the Bar Council of India Rules, this website gives information only. It is not an advertisement or solicitation, and nothing on it is legal advice.</p>
    <p>${esc(footerData.placeholderNote)}</p>
    <p>© ${year} ${esc(advocate.name)}. ${esc(footerData.credit)}</p>
  </div>
</footer>`;
}

/** BCI Rule 36 disclaimer dialog markup; behaviour lives in lib/disclaimer.ts. */
export function disclaimerDialog(): string {
  return `<dialog id="disclaimer" class="gate" aria-labelledby="gate-title" aria-describedby="gate-desc">
  <button type="button" class="gate__close" data-close hidden aria-label="Close disclaimer">${icons.close}</button>
  <p class="gate__org">${esc(advocate.name)}, ${esc(advocate.designation)}</p>
  <h2 id="gate-title" class="gate__title">${esc(disclaimer.title)}</h2>
  <div data-main>
    <div id="gate-desc" class="gate__body">
      <p>${esc(disclaimer.intro)}</p>
      <ol class="gate__points">${each(disclaimer.points, (p) => `<li>${esc(p)}</li>`)}</ol>
      <details class="gate__full">
        <summary>Read full disclaimer</summary>
        ${each(disclaimer.full, (p) => `<p>${esc(p)}</p>`)}
      </details>
      <p class="gate__demo">${esc(disclaimer.demoNote)}</p>
    </div>
    <div class="gate__actions">
      <button type="button" class="btn btn--solid" data-agree>I agree &amp; enter site</button>
      <button type="button" class="btn btn--line" data-decline>I do not agree</button>
    </div>
  </div>
  <div data-declined hidden class="gate__declined" role="status">
    <p>You have not accepted the disclaimer, so the website will remain closed. You may close this tab, or return to the disclaimer.</p>
    <button type="button" class="btn btn--line" data-return>Return to disclaimer</button>
  </div>
</dialog>`;
}
