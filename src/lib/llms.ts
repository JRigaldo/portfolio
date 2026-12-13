import { getCollection } from 'astro:content';
import { SITE } from './seo';

// Textes communs aux fichiers llms.txt et llms-full.txt.
export const intro = `# Jeremy Rigaldo

> Designer UX/UI et développeur web, dans la région lausannoise (Vaud, Suisse). Graphiste diplômé de l'ERACOM (CFC, 2014), il dessine et code des interfaces depuis 2014. Il travaille aujourd'hui en R&D chez Protocol SA, où il conçoit des applications d'IA qui automatisent des processus métier sans que l'utilisateur ait à écrire de prompt.

- Design : parcours utilisateur, maquettes, prototypes, identité visuelle, suite Adobe.
- Développement web : PHP avec Symfony, API Platform et Doctrine, JavaScript et TypeScript avec React, React Native, Next.js et Astro, PostgreSQL, MySQL, Odoo.
- IA : applications basées sur des LLM, RAG, LangGraph, modèles locaux avec Ollama et vLLM, n8n. Une grande partie du code de ses projets d'IA est écrite avec Claude Code, sous sa direction ; chaque page de projet indique la part mesurée.
- Mise en production : Docker, Traefik, Caddy, Dokploy, GitHub Actions.
- Contact : ${SITE}/ (bouton « Me contacter »), GitHub https://github.com/JRigaldo, LinkedIn https://www.linkedin.com/in/jeremyrigaldo/`;

export async function projects() {
	return (await getCollection('work')).sort((a, b) => b.data.publishDate.valueOf() - a.data.publishDate.valueOf());
}

export const clean = (s: string) => s.replace(/\s+/g, ' ').trim();
