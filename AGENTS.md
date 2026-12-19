# Repository Guidelines

## Scope

A code highlighting service at `hl.fouram.co`: `POST /api/highlight` takes code and a
language and answers Shiki's HTML (`docs/api.md`). Deployed on Vercel from `main`.

It exists because Phiki, Shiki's PHP port, highlighted shell scripts wrongly on the
PHP host, whose PCRE was too old (phikiphp/phiki#54). The PHP site at
`jakubpelak.com` calls this service instead, server to server, with
`Content-Type: application/json`, and shows the HTML as it comes, styled for the
default theme. Keep the API compatible with it:

- the request (`code`, `language`, `theme`), the answer (`{ html }` or `{ error }`)
  and the default theme `one-dark-pro` stay as they are;
- `tests/fixtures/` holds a snippet from the site and the HTML the service gave it
  before Shiki 4. Never update the fixture to make a dependency bump pass: a
  difference there shows on the site, so look at it first.

- Don't commit unless asked.
- Don't deploy unless asked.

## Code

- JavaScript, no types: no TypeScript, no JSDoc type annotations.
- SvelteKit 3 on `@sveltejs/adapter-vercel`, Node 24 (`engines` in `package.json`
  picks Vercel's runtime). Config lives in `sveltekit({...})` in `vite.config.js`,
  imports use `#lib/...`. Look up anything Kit 3 or Svelte 5 in the Svelte docs rather
  than from memory of Kit 2.
- Highlighting lives in `#lib/server/highlight.js`; the endpoint and the home page
  both use it.
- Every answer of the API is JSON, errors too: `{ error }`, with 400 for what the
  caller got wrong and 500 for our side. Keep `docs/api.md` in step with the endpoint.
- SvelteKit's CSRF check rejects a cross-site `POST` without a JSON content type
  (403) before the endpoint runs. That's fine for the API's callers; leave it on.
- Vercel streams the answers (the adapter sets `experimentalResponseStreaming`), so its
  4.5 MB response limit doesn't apply: a 1 MB snippet came back live as 5.7 MB of JSON
  (December 2026). Don't cap `code` for the answer's sake; Vercel's 4.5 MB request
  limit already bounds the input, and that much takes a few seconds to highlight.

## Design

- Type, colour and layout follow the Tablo Design System,
  [DESIGN.md](https://github.com/lemmon/tablo/blob/main/DESIGN.md). Copy a token into
  `src/app.css` when a page starts using it, not before.
- Pages follow the garner-website landing (`lemmon/garner-website`, `home.twig`): one
  column of `max-w-152`, centred, the name in `text-blue-strong` above a `text-5xl`
  headline and muted `text-xl` copy. The error page is garnerphp.com's 404: one line
  of text, no heading.
- Panels and code blocks have 8px corners (`rounded-lg`), as on toss (grabtoss.com),
  although `lemmon/design` has none. A control inside a panel, such as the copy
  button, is 6px (`rounded-md`).
- Buttons are pills, the `.button` class in `src/app.css`, at least `min-w-32` wide:
  `bg-foreground text-background` (near black) for the main action, not Tablo's blue,
  and `bg-neutral-500/10` for the rest, side by side in `flex flex-wrap gap-2`. Blue
  marks the site: its name, the loading bar and focus outlines.
- No hover effects, except a faint one (`bg-neutral-500/5`) on the copy button.
- The home page's command is highlighted by the service itself, in `tablo-light`, at
  build time.
- `PageLoader.svelte` comes from `lemmon/design`.

## Theme

`themes/tablo-light.json` is the Tablo Design System's code theme, in the VS Code
theme format, so other projects can copy it (Shiki, Phiki, VS Code). The API takes it
by name, `tablo-light`. Almost everything is the text colour; the rest:

- blue `#00f`: keywords, tags, property names and keys;
- green-strong: strings; purple-strong: numbers, constants, attributes, flags;
- neutral-500 (4.7:1 on white): comments and punctuation;
- red, green and yellow-strong for diffs and errors only. No italics or bold, except
  in Markdown.

Colours are Tablo's text colours, readable on white: change them there first.
`/demo` shows every example in `src/routes/demo/samples.js` in it, or in any theme with
`?theme=`. It's for checking themes: not linked, and not indexed.

## Checks

`npm test` (Vitest, `tests/`) and `npm run lint` must pass. CI
(`.github/workflows/ci.yml`) runs them and the build on pushes to main and on pull
requests. A pre-commit hook (Husky and lint-staged, configured in `package.json`) fixes
and checks staged files. Dependabot opens a monthly pull request for updates.
