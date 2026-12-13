import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	// Adresse publique : sert aux liens canoniques, au sitemap et aux données structurées.
	site: 'https://jeremyrigaldo.ch',
	trailingSlash: 'always',
});
