# Shadow Lord

A satirical idle/tycoon game where you quietly run a secret society that takes
over the world — styled as a redacted classified-dossier "case file".

This repo is the small, real project built out of the original single-file
prototype (`shadow-lord.html`, kept for reference as the source of truth for
tone, visual identity, and game math).

## Stack

Vite + vanilla TypeScript, no game framework, no external art assets — a single
deployable static site.

- `index.html` — page markup
- `src/state.ts` — game data (generators, upgrades, doctrine) + reducers
- `src/engine.ts` — tick math: influence/sec, heat, costs, prestige payout
- `src/ui.ts` — rendering + input wiring
- `src/main.ts` — entry: game loop + boot
- `src/style.css` — dossier styling

## Develop

```bash
npm install
npm run dev        # local dev server
npm run typecheck  # tsc --noEmit
npm run lint       # eslint
npm run format     # prettier --write
npm run build      # typecheck + production build to dist/
npm run preview    # serve the production build
```
