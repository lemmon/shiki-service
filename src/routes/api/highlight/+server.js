import { json } from '@sveltejs/kit';
import { codeToHtml } from 'shiki';

export async function POST({ request }) {
	const { code, language, theme = 'one-dark-pro' } = await request.json();

	if (!code || !language) {
		return json({ error: 'Missing code or language parameter' }, { status: 400 });
	}

	try {
		const html = await codeToHtml(code, {
			lang: language,
			theme: theme
		});

		return json({ html });
	} catch (error) {
		console.error('Highlighting error:', error);
		return json({ error: 'Failed to highlight code' }, { status: 500 });
	}
}
