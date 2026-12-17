# Using these demos in psorbit.com

There are three ways to bring the advocate demos into the PS Orbit Studio website, from least to most effort.

## 1. Link to the live demo

The simplest option, and the best for a portfolio or pricing page.

```html
<a href="https://param141.github.io/Lawyers-Website/tier1-flagship/" target="_blank" rel="noopener">
  View the Flagship chambers demo
</a>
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
| A section (hero, practice rows, notes, and so on) | `tierN-*/src/components/<Section>.tsx` |
| The BCI disclaimer gate | `src/components/DisclaimerGate.tsx` and `src/lib/useDisclaimer.ts` |

A suggested prompt for Antigravity, run in the psorbit.com project with this repository available:

> Port the `Practice` section from `Lawyers-Website/tier1-flagship/src/components/Practice.tsx` into our site as a showcase block. Bring the CSS custom properties it uses from `src/styles/tokens.css` under a `.demo-tier1` scope, so they do not clash with our own tokens. Bring the matching rules from `src/styles/sections.css`. Keep the data shape from `src/data/chamber.ts`, but import only the `practiceAreas` array.

Notes for porting:

- **Scope the tokens.** Wrap the lifted section in a class (for example `.demo-tier1`) and declare the tokens on that class instead of `:root`.
- **Fonts.** Tier 1 uses `@fontsource-variable/big-shoulders-display` and `@fontsource-variable/source-serif-4`. Install them in psorbit.com, or map `--f-display` and `--f-body` to your own fonts.
- **Keep the disclaimer** whenever an advocate's content is shown as a working page rather than a screenshot.
- **Keep the placeholder notice** on anything that shows the fictional names or enrolment numbers.

## Turning a demo into a client site

1. Copy the tier folder into a new repository.
2. Replace `src/data/chamber.ts` with the client's real details. Confirm the enrolment number and Bar Council with the advocate.
3. Adjust `src/styles/tokens.css` for the client's colours.
4. Remove `<meta name="robots" content="noindex">` from `index.html` and remove the demo notice from the data file.
5. Point a custom domain at GitHub Pages, or deploy the `dist/` folder to any static host.
