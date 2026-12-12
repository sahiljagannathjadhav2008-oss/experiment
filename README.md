# Sahil Jadhav — Portfolio Studio

A dark, red/orange, reference-inspired interactive portfolio workspace. The canvas is the primary visual: oversized editorial typography, animated orbital artwork, floating decorative cursor markers, project rows, stats, toolkit and contact sections. The surrounding editor provides inspection, layer ordering, JSON editing, undo/redo and standalone HTML export.

## Run locally

```bash
npm install
npm run dev
```

## GitHub Pages

1. Upload the contents of this folder to the root of your repository.
2. Open **Settings → Pages** and select **GitHub Actions** as the source.
3. Push to `main` or `master`. The included workflow installs dependencies, runs tests, builds Vite and deploys `dist`.

The workflow intentionally does not enable npm's setup-node cache, so it does not require a lockfile just to initialize Node.

## Multiplayer

Real shared cursors and document synchronization require a Supabase project. Copy `.env.example` to `.env` for local development, or add the `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, and optional `VITE_ROOM_ID` repository variables for GitHub Actions. Run `supabase/schema.sql` in the Supabase SQL editor if using the provided schema. Without credentials the studio remains in local mode.

The floating coloured cursor markers around the hero artwork are decorative motion graphics, not remote users. Actual collaborator cursors are shown only after Supabase Realtime connects. The build-command helper is local rule-based functionality, not an autonomous AI agent.

## Tests and build

```bash
npm test
npm run build
```

The automated Node tests pass in the supplied environment. A local Vite production build could not be verified here because dependency installation timed out; GitHub Actions will perform the actual dependency install and production build.

## Edit portfolio content

Use the Inspector, Layers panel or JSON editor in the studio. The project content starts in `src/content.js`.
