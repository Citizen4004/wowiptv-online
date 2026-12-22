import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    h1: z.string(),
    takeaway: z.string(),
    audience: z.string(),
    keyword: z.string(),
    category: z.enum([
      'best-iptv-canada',
      'pricing-plans',
      'devices-setup',
      'apps-players',
      'fix-iptv-problems',
      'sports-channels',
      'learn-iptv',
      'iptv-quebec',
      'iptv-by-city',
    ]),
    origin: z.enum(['mirrored', 'new']).default('new'),
    lang: z.enum(['en-CA', 'fr-CA']).default('en-CA'),
    datePublished: z.string().default('2026-12-17'),
    dateModified: z.string().default('2026-12-17'),
    noIndex: z.boolean().optional().default(false),
    mergedInto: z.string().optional(),
    faqs: z
      .array(
        z.object({
          q: z.string(),
          a: z.string(),
        })
      )
      .optional(),
  }),
});

export const collections = { blog };
