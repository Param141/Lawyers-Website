# Advocate website demos (PS Orbit Studio)

Three sample websites for Indian advocates, one per pitch tier, built from a single repository and published to GitHub Pages.

| Tier | Folder | Live URL (after deploy) |
| --- | --- | --- |
| Demo index | `scripts/assemble.mjs` generates it | https://param141.github.io/Lawyers-Website/ |
| Tier 1, Flagship chambers | `tier1-flagship/` | https://param141.github.io/Lawyers-Website/tier1-flagship/ |
| Tier 2, Chamber portal | `tier2-chamber/` | https://param141.github.io/Lawyers-Website/tier2-chamber/ |
| Tier 3, Essentials | `tier3-essentials/` (in progress) | https://param141.github.io/Lawyers-Website/tier3-essentials/ |

Every name, enrolment number, address and contact detail in these demos is a fictional placeholder.

## Compliance by design (BCI Rule 36)

- Each site opens with a Bar Council of India Rule 36 disclaimer in a modal dialog. The rest of the page stays inert until the visitor chooses **I agree & enter site**. Escape does not skip the gate, and there is a **Read full disclaimer** option and an **I do not agree** option.
- The agreement is stored in `sessionStorage`, so it lasts for the browser tab's session only. A footer link reopens the disclaimer at any time.
- No testimonials, ratings, win rates, case outcomes, client logos, fee packages or booking forms. Contact is limited to the chamber address, phone, email and hours, with a note that briefs are not accepted through the website.

## Stack

Each tier is its own Vite + React + TypeScript project, part of an npm workspace at the root.

- `base: './'` in every `vite.config.ts`, so assets resolve under any sub-path.
- Fonts are bundled from Fontsource packages. There are no external image, font or script hosts.
- Structure inside each tier:
  - `src/data/` holds all copy. To re-skin a demo for a real client, edit this file.
  - `src/styles/tokens.css` holds the colour, type and spacing tokens.
  - `src/components/` holds one component per section, plus the disclaimer gate.
  - `src/lib/` holds hooks, such as the disclaimer acknowledgement.

## Run locally

```powershell
npm install
```

```powershell
npm run dev:tier1
```

```powershell
npm run dev:tier2
```

Tier 2 uses hash URLs for its pages (for example `.../tier2-chamber/#/practice`), so every page loads on GitHub Pages without server rewrites.

To check the production build exactly as GitHub Pages will serve it:

```powershell
npm run build
```

```powershell
node scripts/serve-subpath.mjs
```

Then open http://localhost:5180/Lawyers-Website/.

## Publish to GitHub Pages (one-time setup)

The repository https://github.com/Param141/Lawyers-Website already exists. From this folder:

1. Connect this folder to the repository and push:

   ```powershell
   git init -b main
   ```

   ```powershell
   git remote add origin https://github.com/Param141/Lawyers-Website.git
   ```

   ```powershell
   git add -A
   ```

   ```powershell
   git commit -m "Add Tier 1 flagship advocate demo and Pages deployment"
   ```

   ```powershell
   git push -u origin main
   ```

   If the GitHub repository already has a commit (for example a README created on github.com), run `git pull origin main --allow-unrelated-histories` before pushing.

2. On GitHub, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Open the **Actions** tab. The *Deploy demos to GitHub Pages* workflow runs on every push to `main`. You can also start it by hand with **Run workflow**. When it finishes, the URLs in the table above go live.

## Adding the next tier

1. Create the folder (for example `tier2-chamber/`) with its own `package.json` whose `build` script outputs to `dist/`.
2. Add the folder to `workspaces` in the root `package.json`.
3. Push. `scripts/assemble.mjs` picks up any tier that has `dist/index.html` and links it from the demo index.

See [INTEGRATION.md](INTEGRATION.md) for using these demos inside psorbit.com.
