import { codeToHtml, ShikiError } from 'shiki';

import tabloLight from '#themes/tablo-light.json' with { type: 'json' };

// The snippets on jakubpelak.com are styled for this one: keep it the default
export const defaultTheme = 'one-dark-pro';

// Our own themes, asked for by name like the ones Shiki bundles
const themes = { 'tablo-light': tabloLight };

// Something wrong with what was asked for, such as a language or a theme
// Shiki doesn't bundle
export class HighlightError extends Error {}

export async function highlight(code, language, theme = defaultTheme) {
  try {
    return await codeToHtml(code, { lang: language, theme: themes[theme] ?? theme });
  } catch (error) {
    if (error instanceof ShikiError) throw new HighlightError(error.message);
    throw error;
  }
}
