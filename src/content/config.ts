import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    seoTitle: z.string().max(60).optional(), // <title> when the headline is too long for search results
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.string().default('PulseCRO Team'),
    tags: z.array(z.string()).default([]),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    draft: z.boolean().default(false),
    faqs: z.array(z.object({ q: z.string(), a: z.string() })).optional(),
    // "Do this in PulseCRO" box: real dashboard steps (and optional real screenshot) shown after the post body.
    pulsecro: z.object({ title: z.string(), steps: z.array(z.string()).min(1), image: z.string().optional(), imageAlt: z.string().optional() }).optional(),
  }),
});

// Help center: short how-to articles shown at /help/<slug>/ (grouped by `section`, sorted by `order`).
const help = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    section: z.enum(['Get started', 'Install', 'Experiences', 'Results', 'Account and billing']),
    order: z.number().default(100),
    updatedDate: z.coerce.date(),
  }),
});

export const collections = { blog, help };
