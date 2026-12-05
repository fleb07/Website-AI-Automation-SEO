/**
 * Content prepared for later, published only when ready (docs/ROADMAP.md):
 *  - risorse:  guides and articles (/risorse, /risorse/<slug>)
 *  - landing:  niche pages (/soluzioni/<slug>), campaign landings (/lp/<slug>)
 *              and local SEO pages (/zone/<slug>)
 * Every entry starts as `draft: true`. Drafts are never built, so no empty or
 * half-written page reaches the sitemap. Set `draft: false` to publish.
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const risorse = defineCollection({
  loader: glob({ base: './src/content/risorse', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string().max(70),
    description: z.string().max(160),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    draft: z.boolean().default(true),
    services: z.array(z.enum(['web', 'seo', 'automation'])).default([]),
  }),
});

const landing = defineCollection({
  loader: glob({ base: './src/content/landing', pattern: '**/*.md' }),
  schema: z.object({
    kind: z.enum(['soluzione', 'campagna', 'zona']),
    title: z.string().max(70),
    description: z.string().max(160),
    h1: z.string(),
    lead: z.string(),
    service: z.enum(['web', 'seo', 'automation']),
    /** zona pages: the town or area, e.g. "Perugia". */
    area: z.string().optional(),
    draft: z.boolean().default(true),
    /** Campaign landings usually stay out of search results. */
    noindex: z.boolean().default(false),
  }),
});

export const collections = { risorse, landing };
