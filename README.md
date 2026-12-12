# Sahil Jadhav — Portfolio Studio

A dark, red-accented portfolio workspace inspired by the supplied screen recording: a code/document editor above a live website preview, with inspector, layers, build-command panel, and a responsive portfolio page.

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
- Node tests and GitHub Actions build/test workflow.

## Run locally

1. Install Node.js 20 or newer.
2. In this directory run `npm install`.
3. Run `npm run dev` and open the local URL printed by Vite.
4. Run `npm test` and `npm run build` to verify.

## Enable actual multiplayer

1. Create a Supabase project.
2. Copy `.env.example` to `.env`.
3. Set `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` (the public anon/publishable key only), and optionally `VITE_ROOM_ID`.
4. Restart the dev server. Click **SHARE** and enter a display name in each browser/device.
5. Open the same room ID in another browser. Cursor presence and document changes are broadcast over Supabase Realtime.

The starter collaboration channel is public and uses the anon key. Do not use it for confidential content or production multi-tenant editing without adding authentication, private channels, authorization and appropriate server-side validation. A client-side anon key is expected to be public; never put a Supabase service-role key in this project.

## About the build assistant

The Build Commands panel is a real, local deterministic command interpreter with a small supported command set. It is **not** an autonomous AI agent and does not call an LLM. A genuine AI agent requires a server-side API endpoint, protected model credentials, a defined tool allowlist, validation, rate limits and a sandbox/approval model for code changes. Those services are not included or falsely simulated here.

## Honest limitations

- Multiplayer does not connect until Supabase environment values are supplied. It is best-effort Realtime broadcast, not a durable collaborative database or conflict-free replicated data type; simultaneous edits can overwrite one another.
- The initial portfolio data and project descriptions are starter content. Replace them with verified personal details before publishing.
- Export creates a standalone HTML snapshot of the current page; it does not bundle remote fonts or host assets offline.
- This is a website workspace, not a hosted cloud IDE. The code pane edits the portfolio JSON document, not arbitrary application source.
- The custom sections added through Layers are placeholders until you build their content.

## Deploy

Run `npm run build` and deploy the generated `dist/` folder to any static host (Netlify, Vercel, Cloudflare Pages, or GitHub Pages). Configure the same `VITE_*` variables in the host's build environment if you want collaboration. Keep the `.env` file out of source control.

## Project structure

- `src/main.js` — workspace UI, live preview, inspector, export and interactions.
- `src/style.css` — responsive dark/red design system.
- `src/content.js` — starter portfolio document.
- `src/agents.js` — local build command interpreter.
- `src/multiplayer.js` — Supabase Realtime collaboration.
- `src/config.js` — environment configuration.
- `tests/` — unit tests for build commands.
