import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'zod';

const projects = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		repo: z.url(),
		stack: z.array(z.string()),
		featured: z.boolean().default(false),
		order: z.number().default(0),
	}),
});

// V2: filterable component gallery (Uiverse/CodePen-style), one entry per
// component with a variant per framework it's been ported to.
const components = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/components' }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		frameworks: z.array(
			z.enum(['react', 'react-native', 'vue', 'svelte', 'astro', 'nuxt']),
		),
		tags: z.array(z.string()).default([]),
	}),
});

export const collections = { projects, components };
