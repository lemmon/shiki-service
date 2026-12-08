import { readFileSync } from 'node:fs';

import { describe, expect, test } from 'vitest';

import { POST } from '../src/routes/api/highlight/+server.js';

const fixture = (name) => readFileSync(new URL(`fixtures/${name}`, import.meta.url), 'utf8');

async function call(body, init = {}) {
  const request = new Request('http://localhost/api/highlight', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: typeof body === 'string' ? body : JSON.stringify(body),
    ...init,
  });
  const response = await POST({ request });
  return {
    status: response.status,
    type: response.headers.get('content-type'),
    body: await response.json(),
  };
}

describe('POST /api/highlight', () => {
  // The snippet at jakubpelak.com/snippets/rename-png-files-to-random-uuids, as
  // the service rendered it before the upgrade: a change here shows on the site
  test('renders what the site shows, byte for byte', async () => {
    const code = fixture('rename-png-files.sh');
    const { status, body } = await call({ code, language: 'bash' });
    expect(status).toBe(200);
    expect(body.html).toBe(fixture('rename-png-files.html').trimEnd());
  });

  test('defaults to one-dark-pro', async () => {
    const { body } = await call({ code: 'echo "hi"', language: 'bash' });
    expect(body).toEqual({
      html: '<pre class="shiki one-dark-pro" style="background-color:#282c34;color:#abb2bf" tabindex="0"><code><span class="line"><span style="color:#56B6C2">echo</span><span style="color:#98C379"> "hi"</span></span></code></pre>',
    });
  });

  test('takes a theme', async () => {
    const { status, body } = await call({ code: 'x', language: 'js', theme: 'github-dark' });
    expect(status).toBe(200);
    expect(body.html).toMatch(/^<pre class="shiki github-dark"/);
  });

  test('takes our own tablo-light theme by name', async () => {
    const { status, body } = await call({
      code: 'const a = 1',
      language: 'js',
      theme: 'tablo-light',
    });
    expect(status).toBe(200);
    expect(body.html).toMatch(/^<pre class="shiki tablo-light"/);
    expect(body.html).toContain('<span style="color:#0000FF">const</span>');
  });

  test('answers JSON for missing values', async () => {
    const { status, type, body } = await call({ code: 'x' });
    expect(status).toBe(400);
    expect(type).toMatch(/^application\/json/);
    expect(body).toEqual({ error: 'Missing code or language parameter' });
  });

  test('answers 400 for a language or a theme Shiki lacks', async () => {
    const language = await call({ code: 'x', language: 'nope' });
    expect(language.status).toBe(400);
    expect(language.body.error).toMatch(/Language `nope`/);

    const theme = await call({ code: 'x', language: 'js', theme: 'nope' });
    expect(theme.status).toBe(400);
    expect(theme.body.error).toMatch(/Theme `nope`/);
  });

  test('answers 400 for values that are not strings', async () => {
    const { status, body } = await call({ code: 42, language: 'js' });
    expect(status).toBe(400);
    expect(body).toEqual({ error: 'code, language and theme must be strings' });
  });

  test('answers 400 for a body that is not a JSON object', async () => {
    for (const body of ['not json', '[]', 'null']) {
      const result = await call(body);
      expect(result.status).toBe(400);
      expect(result.body).toEqual({ error: 'Send a JSON object' });
    }
  });
});
