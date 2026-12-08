import { error } from '@sveltejs/kit';

import { highlight, HighlightError } from '#lib/server/highlight.js';

import samples from './samples.js';

// Every example in one theme: tablo-light, or any other with ?theme=
export async function load({ url }) {
  const theme = url.searchParams.get('theme') || 'tablo-light';
  try {
    const examples = await Promise.all(
      samples.map(async ({ language, code }) => ({
        language,
        html: await highlight(code, language, theme),
      })),
    );
    return { theme, examples };
  } catch (err) {
    if (err instanceof HighlightError) error(400, err.message);
    throw err;
  }
}
