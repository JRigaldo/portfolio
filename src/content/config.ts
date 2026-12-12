import { defineCollection, z } from 'astro:content';

export const collections = {
	work: defineCollection({
		schema: z.object({
			title: z.string(),
			description: z.string(),
			publishDate: z.coerce.date(),
			tags: z.array(z.string()),
			img: z.string().optional(),
			status: z.string().optional(),
			ai_label: z.string().optional(),
			ai_note: z.string().optional(),
			img_alt: z.string().optional(),
		}),
	}),
};
