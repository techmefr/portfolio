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
		backend: z.boolean().default(false),
		order: z.number().default(0),
	}),
});

// Personal stock, not routed on the public site (out of scope per brief —
// genre already saturated by uiverse.io). Kept here only as a versioned
// reference; a local, unrouted page can list them side by side later.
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

// Live CSS/JS experiments, css-tricks/Josh-Comeau style: a short writeup next
// to a real interactive demo (no external sandbox embeds).
const demos = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/demos' }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		tags: z.array(z.string()).default([]),
		order: z.number().default(0),
	}),
});

// Blog: Markdown only, no CMS — an article is a decision worth arguing, not
// a news post, so it doesn't need a runtime backend to be edited rarely.
const blog = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
	schema: z.object({
		title: z.string(),
		excerpt: z.string(),
		publishedAt: z.string(),
		tags: z.array(z.string()).default([]),
		draft: z.boolean().default(false),
	}),
});

// Log: fréquent, court — évolutions de projets et veille commentée. Séparé du
// blog exprès : /blog reste 100% profond (Comeau), /log absorbe le rythme
// Korben sans diluer le positionnement du blog.
const log = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/log' }),
	schema: z.object({
		title: z.string(),
		publishedAt: z.string(),
		type: z.enum(['projet', 'veille']),
		// 'veille' posts are a weekly digest à la Codrops Collective — plusieurs
		// liens commentés dans un seul post. 'projet' posts utilisent le corps
		// Markdown à la place (une seule mise à jour, pas une liste).
		links: z.array(z.object({ url: z.url(), comment: z.string() })).optional(),
		draft: z.boolean().default(false),
	}),
});

export const collections = { projects, components, demos, blog, log };
