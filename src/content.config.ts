import { glob } from 'astro/loaders'
import { defineCollection, z } from 'astro:content'

const blog = defineCollection({
    loader: glob({
        base: './src/content/blog',
        pattern: '**/*.{md,mdx}',
    }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		pubDate: z.coerce.date(),
		updatedDate: z.coerce.date().optional(),
		pending: z.boolean().default(false),
		coverImageCredit: z.string().optional(),
		category: z.string().default('Uncategorized'),
		tags: z.array(z.string()).default([]),
		draft: z.boolean().default(false),
	}),
})

const drinks = defineCollection({
	loader: glob({
		base: './src/content/drinks',
		pattern: '**/*.{md,mdx}',
	}),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		pubDate: z.coerce.date().optional(),
		englishName: z.string().optional(),
		bar: z.string(),
		location: z.string(),
		countryOrRegion: z.string(),
		image: z.string().optional(),
		illustration: z.boolean().default(false),
		baseSpirits: z.array(z.string()).default([]),
		ingredients: z.array(z.object({
			name: z.string(),
			amount: z.string(),
		})).default([]),
		method: z.array(z.string()).default([]),
		flavorNotes: z.string(),
		bartenderConversation: z.array(z.string()).default([]),
		tags: z.array(z.string()).default([]),
		status: z.enum(['draft', 'published']).default('draft'),
		draft: z.boolean().default(false),
	}),
})

export const collections = { blog, drinks }
