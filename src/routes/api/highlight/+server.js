import { defaultTheme, highlight, HighlightError } from '#lib/server/highlight.js';

// Every answer is JSON, errors too: { error }
const problem = (status, error) => Response.json({ error }, { status });

export async function POST({ request }) {
  const body = await request.json().catch(() => undefined);
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return problem(400, 'Send a JSON object');
  }

  const { code, language, theme } = body;
  if (!code || !language) {
    return problem(400, 'Missing code or language parameter');
  }
  if (
    typeof code !== 'string' ||
    typeof language !== 'string' ||
    (theme && typeof theme !== 'string')
  ) {
    return problem(400, 'code, language and theme must be strings');
  }

  try {
    return Response.json({ html: await highlight(code, language, theme || defaultTheme) });
  } catch (error) {
    if (error instanceof HighlightError) return problem(400, error.message);
    console.error('Highlighting error:', error);
    return problem(500, 'Failed to highlight code');
  }
}
