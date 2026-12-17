// Collects each tier's build into one GitHub Pages site:
//   _site/index.html              -> demo index (generated below)
//   _site/tier1-flagship/...      -> tier1-flagship/dist
//   _site/tier2-chamber/...       -> tier2-chamber/dist (once it exists)
//   _site/tier3-essentials/...    -> tier3-essentials/dist (once it exists)
import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const out = join(root, '_site');

const tiers = [
  {
    dir: 'tier1-flagship',
    name: 'Tier 1: Flagship chambers',
    sample: 'Adv. Raghavendra Kulkarni & Associates, Mumbai',
    note: 'Editorial dark and brass design, full-screen menu, practice rows by forum, legal notes.',
  },
  {
    dir: 'tier2-chamber',
    name: 'Tier 2: Chamber portal',
    sample: 'Adv. Ananya Mehrotra, High Court of Delhi',
    note: 'Structured multi-page portal: profile, practice areas, matters, legal notes, contact.',
  },
  {
    dir: 'tier3-essentials',
    name: 'Tier 3: Essentials',
    sample: 'Adv. Saurabh Awasthi, District and Sessions Court, Lucknow',
    note: 'Fast single page with a lean script bundle: background, enrolment and courts, practice areas, notes, chamber.',
  },
];

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

const built = tiers.map((t) => {
  const dist = join(root, t.dir, 'dist');
  const ok = existsSync(join(dist, 'index.html'));
  if (ok) cpSync(dist, join(out, t.dir), { recursive: true });
  console.log(`${ok ? 'included' : 'skipped '} ${t.dir}`);
  return { ...t, ok };
});

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

const cards = built
  .map(
    (t) => `      <li>
        <h2>${esc(t.name)}</h2>
        <p class="sample">${esc(t.sample)}</p>
        <p>${esc(t.note)}</p>
        ${t.ok ? `<a href="./${t.dir}/">Open demo</a>` : '<span class="soon">In progress</span>'}
      </li>`,
  )
  .join('\n');

writeFileSync(
  join(out, 'index.html'),
  `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="robots" content="noindex" />
  <title>Advocate website demos | PS Orbit Studio</title>
  <style>
    :root { color-scheme: light; }
    body { margin: 0; font: 17px/1.6 system-ui, -apple-system, 'Segoe UI', sans-serif; color: #1d2330; background: #f5f6f8; }
    main { width: min(1080px, 100% - 2.5rem); margin: 0 auto; padding: 4rem 0; }
    h1 { font-size: clamp(2rem, 5vw, 3rem); line-height: 1.1; margin: 0 0 .75rem; }
    .lede { max-width: 60ch; color: #4a5263; margin: 0 0 2.5rem; }
    ul { list-style: none; padding: 0; margin: 0; display: grid; gap: 1.25rem; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); }
    li { background: #fff; border: 1px solid #dde1e8; border-radius: 10px; padding: 1.5rem; display: grid; gap: .5rem; align-content: start; }
    h2 { font-size: 1.2rem; margin: 0; }
    p { margin: 0; color: #4a5263; }
    .sample { color: #1d2330; font-style: italic; }
    a { justify-self: start; margin-top: .5rem; background: #1d2330; color: #fff; text-decoration: none; padding: .6rem 1rem; border-radius: 6px; font-weight: 600; }
    a:focus-visible { outline: 3px solid #4f7cff; outline-offset: 2px; }
    .soon { margin-top: .5rem; color: #8a91a0; font-weight: 600; }
    footer { margin-top: 3rem; font-size: .9rem; color: #6a7282; }
  </style>
</head>
<body>
  <main>
    <h1>Advocate website demos</h1>
    <p class="lede">Sample websites for Indian advocates by PS Orbit Studio. Each demo opens with a Bar Council of India Rule 36 disclaimer, and every name, enrolment number and contact detail in it is a fictional placeholder.</p>
    <ul>
${cards}
    </ul>
    <footer>PS Orbit Studio</footer>
  </main>
</body>
</html>
`,
);

// Tell GitHub Pages not to run Jekyll over the output.
writeFileSync(join(out, '.nojekyll'), '');
console.log('wrote _site/');
