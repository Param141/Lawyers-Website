# Using these demos in psorbit.com

There are three ways to bring the advocate demos into the PS Orbit Studio website, from least to most effort.

## The three demos

| Tier | Pitch price | Live demo | Best for |
| --- | --- | --- | --- |
| Tier 3, Essentials | ₹15,000 | https://param141.github.io/Lawyers-Website/tier3-essentials/ | Solo district and sessions court practitioners who need a fast single page with their enrolment, courts and chamber address |
| Tier 2, Chamber portal | ₹20,000–₹25,000 | https://param141.github.io/Lawyers-Website/tier2-chamber/ | High Court advocates who want separate pages for profile, practice areas, notable matters and legal notes |
| Tier 1, Flagship chambers | ₹30,000–₹35,000 | https://param141.github.io/Lawyers-Website/tier1-flagship/ | Chambers with associates who want an editorial, high-craft presence |

All three demos are listed at https://param141.github.io/Lawyers-Website/.

**Pricing notes:**
- These are pitch figures for PS Orbit Studio's own pricing page. They do not appear on the demo sites, and should never appear on a client's site: fee solicitation is not allowed under Rule 36.
- When you put them on psorbit.com, state what each tier includes, for example the number of pages, legal notes set up at launch, and rounds of revisions. That way the price reads as a description of the build, not of legal services.

## 1. Link to the live demo

The simplest option, and the best for a portfolio or pricing page.

```html
<a href="https://param141.github.io/Lawyers-Website/tier1-flagship/" target="_blank" rel="noopener">
  View the Flagship chambers demo
</a>
```

A pricing-card pattern for psorbit.com, one card per tier:

```html
<article class="tier-card">
  <h3>Essentials</h3>
  <p class="tier-card__price">₹15,000</p>
  <p>Single-page site for a solo practitioner, with a Bar Council disclaimer gate, enrolment details, courts, practice areas and chamber address.</p>
  <a href="https://param141.github.io/Lawyers-Website/tier3-essentials/" target="_blank" rel="noopener">View demo</a>
</article>
```

Each demo opens with its own Bar Council disclaimer, so nothing extra is needed on the psorbit.com side.

## 2. Embed the demo in a page

Use this to show a demo inside a device frame or a case-study page.

```html
<iframe
  src="https://param141.github.io/Lawyers-Website/tier1-flagship/"
  title="Flagship chambers demo website"
  loading="lazy"
  style="width: 100%; aspect-ratio: 16 / 10; border: 0; border-radius: 12px;"
></iframe>
```

Things to know:

- The disclaimer gate appears inside the frame on first view, as it should. Agreement is kept per browser tab.
- If the browser blocks storage inside third-party frames, the gate reappears on each load. The site still works, because it falls back to in-memory state.
- GitHub Pages does not send headers that block framing, so the embed works today. If the demos later move to a custom domain with a `frame-ancestors` policy, allow `https://psorbit.com`.

## 3. Lift sections, tokens or components with Antigravity

Each tier is organised so that parts can be copied across without untangling them.

| What you want | Where it lives |
| --- | --- |
| Colours, type scale, spacing | `tierN-*/src/styles/tokens.css` (CSS custom properties) |
| Base resets and button styles | `tierN-*/src/styles/base.css` |
| Section styles | `tierN-*/src/styles/sections.css`, grouped by section with comment headers |
| Copy and placeholder data | `tierN-*/src/data/*.ts`, typed with TypeScript interfaces |
| A section in Tier 1 or 2 (React) | `tier1-flagship/src/components/<Section>.tsx`, `tier2-chamber/src/components/` and `tier2-chamber/src/pages/` |
| A section in Tier 3 (plain TypeScript) | `tier3-essentials/src/components/sections.ts`. Each function returns an HTML string, so it ports to any framework. |
| The BCI disclaimer gate | Tiers 1 and 2: `src/components/DisclaimerGate.tsx` and `src/lib/useDisclaimer.ts`. Tier 3: `src/components/chrome.ts` and `src/lib/disclaimer.ts`. |
| Hero portrait card and Background summary card | `tier3-essentials/src/components/sections.ts` (`hero()`, `background()`), styles at the end of `src/styles/sections.css` |

A suggested prompt for Antigravity, run in the psorbit.com project with this repository available:

> Port the `Practice` section from `Lawyers-Website/tier1-flagship/src/components/Practice.tsx` into our site as a showcase block. Bring the CSS custom properties it uses from `src/styles/tokens.css` under a `.demo-tier1` scope, so they do not clash with our own tokens. Bring the matching rules from `src/styles/sections.css`. Keep the data shape from `src/data/chamber.ts`, but import only the `practiceAreas` array.

Notes for porting:

- **Scope the tokens.** Wrap the lifted section in a class (for example `.demo-tier1`) and declare the tokens on that class instead of `:root`.
- **Fonts.** Install the tier's Fontsource packages in psorbit.com, or map the font tokens to your own fonts:
  - Tier 1: `@fontsource-variable/big-shoulders-display` and `@fontsource-variable/source-serif-4`. Tokens: `--f-display`, `--f-body`.
  - Tier 2: `@fontsource/spectral` and `@fontsource-variable/ibm-plex-sans`. Tokens: `--f-serif`, `--f-sans`.
  - Tier 3: `@fontsource-variable/literata` and `@fontsource-variable/atkinson-hyperlegible-next`. Tokens: `--f-head`, `--f-body`.
- **Keep the disclaimer** whenever an advocate's content is shown as a working page rather than a screenshot.
- **Keep the placeholder notice** on anything that shows the fictional names or enrolment numbers.

## Turning a demo into a client site

1. Copy the tier folder into a new repository.
2. Replace `src/data/chamber.ts` with the client's real details. Confirm the enrolment number and Bar Council with the advocate.
3. Adjust `src/styles/tokens.css` for the client's colours.
4. Remove `<meta name="robots" content="noindex">` from `index.html` and remove the demo notice from the data file.
5. Point a custom domain at GitHub Pages, or deploy the `dist/` folder to any static host.
