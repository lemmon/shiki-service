# Shiki service

Code highlighting over HTTP at `hl.fouram.co`: send code and a language, get Shiki's
HTML. The API: [docs/api.md](docs/api.md). Why it exists and what it must stay
compatible with: [AGENTS.md](AGENTS.md).

## Setup

Requires Node 24.

```sh
npm install
npm run dev              # http://localhost:5173
```

## Commands

```sh
npm test                 # Vitest
npm run lint             # Prettier and ESLint, as CI runs them
npm run format
npm run build && npm run preview   # production build
```
