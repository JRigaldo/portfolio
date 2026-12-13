import { getCollection } from 'astro:content';
import { SITE } from '../lib/seo';

// Plan du site pour les moteurs de recherche.
export async function GET() {
	const work = await getCollection('work');
	const urls = [
		{ loc: '/', priority: '1.0' },
		{ loc: '/projets/', priority: '0.9' },
		{ loc: '/a-propos/', priority: '0.8' },
		...work.map((p) => ({ loc: `/projets/${p.slug}/`, priority: '0.7' })),
	];
	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `	<url><loc>${SITE}${u.loc}</loc><priority>${u.priority}</priority></url>`).join('\n')}
</urlset>
`;
	return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
