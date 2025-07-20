import { error } from '@sveltejs/kit';

export async function load({ fetch }) {
  const exampleCode = `function greet() {
  console.log('Hello, Shiki!');
}`; 
  const exampleLanguage = 'javascript';

  try {
    const response = await fetch('/api/highlight', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        code: exampleCode,
        language: exampleLanguage,
      }),
    });

    if (!response.ok) {
      throw error(response.status, 'Failed to highlight code');
    }

    const { html } = await response.json();
    return { highlightedHtml: html };
  } catch (err) {
    console.error('Error fetching highlighted code:', err);
    throw error(500, 'Could not load highlighted code');
  }
}
