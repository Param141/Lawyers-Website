import { advocate, courts, nav, notes, notesIntro, portrait, practiceAreas } from '../data/advocate';
import { each, esc, telHref } from '../lib/html';
import { icons } from './icons';

export function header(): string {
  return `<header class="site-header">
  <div class="wrap site-header__inner">
    <a class="brand" href="#top">
      <span class="brand__name">${esc(advocate.name)}</span>
      <span class="brand__role">Advocate, Lucknow</span>
    </a>
    <nav class="site-nav" aria-label="Sections">
      <ul>${each(nav, (n) => `<li><a href="#${n.id}">${esc(n.label)}</a></li>`)}</ul>
    </nav>
  </div>
</header>`;
}

export function hero(): string {
  const e = advocate.enrolment;
  return `<section id="top" class="hero" aria-labelledby="hero-title">
  <div class="wrap hero__grid">
    <div class="hero__text">
      <p class="hero__role">${esc(advocate.designation)}</p>
      <h1 id="hero-title" class="hero__name">${esc(advocate.name)}</h1>
      <p class="hero__intro">${esc(advocate.intro)}</p>
      <p class="hero__enrol">
        <span>Enrolment no. <strong>${esc(e.number)}</strong></span>
        <span>${esc(e.council)}</span>
      </p>
      <div class="hero__actions">
        <a class="btn btn--solid" href="#practice">Practice areas</a>
        <a class="btn btn--line" href="#chamber">Chamber address</a>
      </div>
    </div>
    <figure class="portrait portrait--hero hero__art">
      <img class="portrait__img" src="${esc(portrait.src)}" alt="${esc(portrait.alt)}" width="900" height="1200" decoding="async" fetchpriority="high" onerror="this.closest('figure').hidden=true">
      <figcaption>${esc(portrait.caption)}<span>${esc(portrait.credit)}</span></figcaption>
    </figure>
  </div>
</section>`;
}

export function background(): string {
  return `<section id="background" class="section" aria-labelledby="bg-title">
  <div class="wrap two-col">
    <div class="bg-side">
      <h2 id="bg-title" class="section__title">Background</h2>
      <dl class="glance">
        <div><dt>Enrolled</dt><dd>${esc(advocate.enrolment.year)}, ${esc(advocate.enrolment.council)}</dd></div>
        <div><dt>Independent practice</dt><dd>${esc(advocate.practiceSince)}</dd></div>
        <div><dt>Courts</dt><dd>${esc(advocate.courtsSummary)}</dd></div>
        <div><dt>Languages</dt><dd>${esc(advocate.languages)}</dd></div>
        <div><dt>Meetings</dt><dd>By prior appointment</dd></div>
      </dl>
    </div>
    <div class="prose">
      ${each(advocate.background, (p) => `<p>${esc(p)}</p>`)}
    </div>
  </div>
</section>`;
}

export function enrolment(): string {
  const e = advocate.enrolment;
  return `<section id="enrolment" class="section section--tint" aria-labelledby="enrol-title">
  <div class="wrap">
    <h2 id="enrol-title" class="section__title">Bar enrolment and courts of appearance</h2>
    <dl class="enrol-strip">
      <div><dt>Enrolment no.</dt><dd class="num">${esc(e.number)}</dd></div>
      <div><dt>State Bar Council</dt><dd>${esc(e.council)}</dd></div>
      <div><dt>Enrolled in</dt><dd>${esc(e.year)}</dd></div>
      <div><dt>Bar association</dt><dd>${esc(e.association)}</dd></div>
    </dl>
    <h3 class="sub-title">Courts of appearance</h3>
    <ul class="cards">
      ${each(
        courts,
        (c) => `<li class="card">
        <span class="card__icon">${icons.scale}</span>
        <h4>${esc(c.name)}</h4>
        <p>${esc(c.detail)}</p>
      </li>`,
      )}
    </ul>
  </div>
</section>`;
}

export function practice(): string {
  return `<section id="practice" class="section" aria-labelledby="practice-title">
  <div class="wrap">
    <h2 id="practice-title" class="section__title">Core practice areas</h2>
    <ul class="practice">
      ${each(
        practiceAreas,
        (a) => `<li>
        <h3>${esc(a.title)}</h3>
        <p>${esc(a.text)}</p>
        <p class="practice__law">${esc(a.law)}</p>
      </li>`,
      )}
    </ul>
  </div>
</section>`;
}

export function infoNotes(): string {
  return `<section id="notes" class="section section--tint" aria-labelledby="notes-title">
  <div class="wrap two-col">
    <div>
      <h2 id="notes-title" class="section__title">Informational notes</h2>
      <p class="muted">${esc(notesIntro)}</p>
    </div>
    <div class="notes">
      ${each(
        notes,
        (n) => `<details class="note">
        <summary>${esc(n.title)}</summary>
        <div class="note__body">
          <ul>${each(n.points, (p) => `<li>${esc(p)}</li>`)}</ul>
          <p class="note__law">${esc(n.law)}</p>
        </div>
      </details>`,
      )}
    </div>
  </div>
</section>`;
}

export function chamber(): string {
  const c = advocate.chamber;
  return `<section id="chamber" class="section" aria-labelledby="chamber-title">
  <div class="wrap">
    <h2 id="chamber-title" class="section__title">Chamber address and hours</h2>
    <div class="chamber">
      <div class="chamber__block">
        <h3>${icons.pin} Address</h3>
        <address>${each(c.lines, (l) => `<span>${esc(l)}</span>`)}</address>
      </div>
      <div class="chamber__block">
        <h3>${icons.clock} Hours</h3>
        <table class="hours">
          <tbody>${each(c.hours, (h) => `<tr><th scope="row">${esc(h.days)}</th><td>${esc(h.time)}</td></tr>`)}</tbody>
        </table>
        <p class="muted">${esc(c.hoursNote)}</p>
      </div>
      <div class="chamber__block">
        <h3>${icons.phone} Telephone and email</h3>
        <p><a href="${telHref(c.phone)}">${esc(c.phone)}</a></p>
        <p><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></p>
      </div>
    </div>
    <p class="notice">${esc(c.noBriefs)}</p>
  </div>
</section>`;
}
