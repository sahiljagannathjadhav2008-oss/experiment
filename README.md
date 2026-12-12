# Sahil Jadhav — Agentic Portfolio Studio

A dark, red-accented interactive portfolio workspace inspired by the supplied screen recording. It includes a code/document editor above a live website preview, inspector, layers, local build-command panel and responsive portfolio page.

## Fastest way to publish on GitHub Pages

This ZIP is prepared for GitHub Pages deployment using GitHub Actions.

1. Create a GitHub repository named `sahil-agentic-portfolio-studio` (or another name).
2. Extract this ZIP on your device.
3. Upload **the contents of this project folder** to the repository root. `index.html`, `package.json`, `vite.config.js`, `src/`, `public/` and `.github/` must be at the root level—not inside an extra nested project folder.
4. Commit the files to the `main` branch.
5. In the repository, open **Settings → Pages**.
6. Under **Build and deployment → Source**, select **GitHub Actions**.
7. Open the **Actions** tab and wait for **Deploy to GitHub Pages** to finish successfully.
8. Open the Pages URL shown in the workflow deployment/environment. It will usually be `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`.

Every push to `main` or `master` automatically runs tests, builds the site and deploys it. You do not need to upload the `dist/` folder manually. The Vite configuration automatically sets the correct repository subpath for project Pages sites.

## Run locally

Requires Node.js 20 or newer. The GitHub Actions workflows use `npm install` without setup-node's npm cache, so a lockfile is not required for the first deployment.

```bash
npm install
npm run dev
```

Run checks/build:

```bash
npm test
npm run build
```

## What works

- Live portfolio preview with Hero, About, Stats, Projects, Toolkit and Contact sections.
- Inspector edits for headings, profile copy, accent colour, project cards, skills and contact details.
- Layer panel with section selection and reordering; add and remove custom sections.
- JSON document editor with validation and apply action.
- Undo/redo for document edits.
- Mobile-width preview toggle.
- Export a standalone HTML portfolio file.
- Local deterministic build commands: `set headline: ...`, `set accent: #rrggbb`, `add section: ...`, `reset portfolio`.
- Supabase Realtime presence/cursor broadcasts and shared document updates after credentials are configured.
- Node tests and GitHub Actions CI/deployment workflows.

## Enable actual multiplayer (optional)

GitHub Pages is a static host and cannot store private server secrets. Supabase's public anon/publishable key is intended for browser use; never put a service-role key in the site.

1. Create a Supabase project.
2. Add GitHub repository **Settings → Secrets and variables → Actions → Variables**:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY` (public anon/publishable key only)
   - optionally `VITE_ROOM_ID`
3. The deployment workflow reads these repository variables automatically. It also builds without multiplayer when they are absent.
4. Push a new commit to trigger a rebuild.
5. Click **SHARE** on the site and use the same room ID on another browser/device.

The starter collaboration channel is public and uses the anon key. Do not use it for confidential content or production multi-tenant editing without adding authentication, private channels, authorization and server-side validation.

## About the build assistant

The Build Commands panel is a local deterministic command interpreter with a small supported command set. It is **not** an autonomous AI agent and does not call an LLM. A genuine AI agent requires a server-side API endpoint, protected model credentials, a defined tool allowlist, validation, rate limits and a sandbox/approval model for code changes. Those services are not included or falsely simulated here.

## Honest limitations

- Multiplayer does not connect until Supabase environment values are supplied. It is best-effort Realtime broadcast, not a durable collaborative database or conflict-free replicated data type; simultaneous edits can overwrite one another.
- The initial portfolio data and project descriptions are starter content. Replace them with verified personal details before publishing.
- Export creates a standalone HTML snapshot; it does not bundle remote fonts or host assets offline.
- This is a website workspace, not a hosted cloud IDE. The code pane edits the portfolio JSON document, not arbitrary application source.
- Custom sections added through Layers are placeholders until you build their content.

## Project structure

- `index.html` — app entry point.
- `vite.config.js` — GitHub Pages base-path handling.
- `src/main.js` — workspace UI, live preview, inspector, export and interactions.
- `src/style.css` — responsive dark/red design system.
- `src/content.js` — starter portfolio document.
- `src/agents.js` — local build command interpreter.
- `src/multiplayer.js` — Supabase Realtime collaboration.
- `src/config.js` — environment configuration.
- `tests/` — unit tests for build commands.
- `.github/workflows/deploy-pages.yml` — test, build and deploy to GitHub Pages.
