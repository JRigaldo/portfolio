// Données partagées pour le référencement (Google et assistants IA).
export const SITE = 'https://jeremyrigaldo.ch';
export const SITE_NAME = 'Jeremy Rigaldo';
export const PERSON_ID = `${SITE}/#person`;
export const WEBSITE_ID = `${SITE}/#website`;

export const person = {
	'@type': 'Person',
	'@id': PERSON_ID,
	name: 'Jeremy Rigaldo',
	url: `${SITE}/`,
	image: `${SITE}/assets/portrait-jeremy.jpg`,
	jobTitle: 'Designer UX/UI, développeur web et R&D en IA',
	description:
		"Graphiste de formation et développeur web depuis 2014. Il conçoit des applications d'IA faciles à utiliser, qui automatisent des processus métier sans prompt.",
	address: { '@type': 'PostalAddress', addressRegion: 'Vaud', addressCountry: 'CH' },
	areaServed: ['Lausanne et environs', 'Canton de Vaud', 'Suisse romande'],
	worksFor: { '@type': 'Organization', name: 'Protocol SA', url: 'https://protocol.ch/' },
	alumniOf: { '@type': 'EducationalOrganization', name: 'ERACOM, École romande d’arts et communication' },
	knowsAbout: [
		'Design UX/UI',
		'Graphisme',
		'Symfony',
		'React',
		'Astro',
		'Next.js',
		'Odoo',
		'Applications LLM',
		'RAG',
		'LangGraph',
		'Docker',
	],
	sameAs: ['https://github.com/JRigaldo', 'https://www.linkedin.com/in/jeremyrigaldo/'],
};

export const website = {
	'@type': 'WebSite',
	'@id': WEBSITE_ID,
	url: `${SITE}/`,
	name: 'Jeremy Rigaldo, designer et développeur',
	inLanguage: 'fr-CH',
	publisher: { '@id': PERSON_ID },
};

export const ld = (...items: object[]) =>
	JSON.stringify({ '@context': 'https://schema.org', '@graph': items }).replace(/</g, '\\u003c');
