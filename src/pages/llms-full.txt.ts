import { SITE } from '../lib/seo';
import { intro, projects, clean } from '../lib/llms';

// Texte intégral des projets, pour les assistants IA.
export async function GET() {
	const work = await projects();
	const sections = work.map((p) => {
		const meta = [
			`Adresse : ${SITE}/projets/${p.slug}/`,
			p.data.status && `Statut : ${p.data.status}`,
			`Thèmes : ${p.data.tags.join(', ')}`,
			p.data.ai_note && `Part de l'IA : ${p.data.ai_note}`,
		].filter(Boolean);
		const body = p.body
			.replace(/<figure[\s\S]*?<\/figure>/g, '')
			.replace(/<div style=[\s\S]*?<\/div>/g, '')
			.replace(/<a href="([^"]+)"[^>]*>([^<]+)<\/a>/g, '[$2]($1)')
			.replace(/\]\(\/(?!\/)/g, `](${SITE}/`)
			.trim();
		return `## ${p.data.title}\n\n${clean(p.data.description)}\n\n${meta.map((m) => `- ${m}`).join('\n')}\n\n${body}`;
	});
	const body = `${intro}\n\n${sections.join('\n\n---\n\n')}\n`;
	return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
