// Examples for /demo, one per language, written to touch most of what each
// grammar colours: keywords, strings, numbers, comments, names, punctuation.

export default [
  {
    language: 'bash',
    code: `#!/bin/bash

# Rename every PNG to a random UUID
for file in *.png; do
  [ -e "$file" ] || exit 0
  uuid=$(uuidgen | tr '[:upper:]' '[:lower:]')
  mv "$file" "\${uuid}.png"
done

curl https://hl.fouram.co/api/highlight \\
  -H 'Content-Type: application/json' \\
  -d '{"code": "echo hi", "language": "bash"}'`,
  },
  {
    language: 'javascript',
    code: `import { readFile } from 'node:fs/promises';

// Counts the lines of a file
export async function count(path, { skipEmpty = true } = {}) {
  const text = await readFile(path, 'utf8');
  const lines = text.split('\\n').filter((line) => !skipEmpty || line);
  return { path, count: lines.length, last: lines.at(-1) ?? null };
}`,
  },
  {
    language: 'typescript',
    code: `type Post = { title: string; tags?: string[] };

export class Feed<T extends Post> {
  #items: T[] = [];

  add(item: T): this {
    this.#items.push(item);
    return this;
  }
}`,
  },
  {
    language: 'php',
    code: `<?php

declare(strict_types=1);

namespace App;

final class Greeter extends Base
{
    // Says hi, at most 3 times
    public function hi(string $name, int $times = 3): string
    {
        return str_repeat("Hi {$name}! ", min($times, 3)) ?? '';
    }
}`,
  },
  {
    language: 'html',
    code: `<!doctype html>
<!-- The card -->
<a href="/posts" class="card" data-id="42">
  <h2>Hello &amp; welcome</h2>
  <img src="cover.jpg" alt="" loading="lazy">
</a>`,
  },
  {
    language: 'css',
    code: `/* Buttons */
.button:hover > svg {
  color: #00f;
  padding: 1rem 0.5rem;
  --gap: calc(var(--spacing) * 2);
}

@media (width > 40rem) {
  .button {
    display: flex;
  }
}`,
  },
  {
    language: 'svelte',
    code: `<script>
  let { items = [] } = $props();
  let count = $derived(items.length);
</script>

{#each items as item (item.id)}
  <p class:empty={!count}>{item.title}</p>
{/each}`,
  },
  {
    language: 'twig',
    code: `{% extends 'default.twig' %}

{% block main %}
  {% for post in posts|slice(0, 3) %}
    <a href="{{ post.url }}">{{ post.title|e }}</a>
  {% endfor %}
{% endblock %}`,
  },
  {
    language: 'json',
    code: `{
  "name": "shiki-service",
  "private": true,
  "version": "0.2.0",
  "engines": { "node": "24.x" },
  "files": ["themes", null]
}`,
  },
  {
    language: 'yaml',
    code: `# Once a month
version: 2
updates:
  - package-ecosystem: npm
    directory: /
    schedule:
      interval: monthly
    open-pull-requests-limit: 5`,
  },
  {
    language: 'markdown',
    code: `# Shiki service

Highlighting over **HTTP** with *Shiki*. See [the API](docs/api.md).

- Send \`code\` and a \`language\`
- Get HTML back

> Built for PHP sites.`,
  },
  {
    language: 'sql',
    code: `-- The latest posts
SELECT id, title, created_at
FROM posts
WHERE published = TRUE AND views > 100
ORDER BY created_at DESC
LIMIT 10;`,
  },
  {
    language: 'diff',
    code: `--- a/vite.config.js
+++ b/vite.config.js
@@ -1,3 +1,3 @@
-import adapter from '@sveltejs/adapter-auto';
+import adapter from '@sveltejs/adapter-vercel';
 import { sveltekit } from '@sveltejs/kit/vite';`,
  },
];
