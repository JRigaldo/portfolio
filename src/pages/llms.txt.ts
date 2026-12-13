import { SITE } from '../lib/seo';
import { intro, projects, clean } from '../lib/llms';

// Résumé du site pour les assistants IA (format llms.txt).
export async function GET() {
	const work = await projects();
	const body = `${intro}

## Pages

- [Accueil](${SITE}/): présentation et projets mis en avant.
- [À propos](${SITE}/a-propos/): parcours, compétences et formation.
- [Projets](${SITE}/projets/): tous les projets.

## Projets

${work.map((p) => `- [${p.data.title}](${SITE}/projets/${p.slug}/): ${clean(p.data.description)}`).join('\n')}

## Optional

- [Version complète](${SITE}/llms-full.txt): le texte intégral de chaque projet.
`;
	return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
