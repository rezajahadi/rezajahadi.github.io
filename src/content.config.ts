import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const text = z.string().trim().min(1);
const date = z.union([z.iso.date(), z.date()]).transform((value) =>
  typeof value === 'string' ? new Date(value + 'T00:00:00Z') : value,
);
const optionalDate = z.preprocess(
  (value) => value === '' || value === null ? undefined : value,
  date.optional(),
);

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '*.md' }),
  schema: z.strictObject({
    title: text,
    description: text,
    urlSlug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).optional(),
    pubDate: date,
    updatedDate: optionalDate,
    tags: z.array(text).default([]),
    contentType: z.enum(['article', 'tutorial', 'note']).default('article'),
    draft: z.boolean().default(true),
  }).refine(({ pubDate, updatedDate }) => !updatedDate || updatedDate >= pubDate, {
    message: 'updatedDate must be on or after pubDate',
    path: ['updatedDate'],
  }),
});

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '*.md' }),
  schema: z.object({
    title: text,
    description: text,
    order: z.number().int().positive(),
    featured: z.boolean().default(false),
    technologies: z.array(text).min(1),
    repository: z.url(),
    slides: z.url().optional(),
  }),
});

export const collections = { blog, projects };
