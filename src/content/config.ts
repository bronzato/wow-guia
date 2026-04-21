import { defineCollection, z } from 'astro:content';

const guides = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    icon: z.string().default('inv_misc_questionmark'),
    category: z.string().default('geral'),
    difficulty: z.enum(['iniciante', 'intermediario']).default('iniciante'),
    order: z.number().default(100),
    updated: z.date(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { guides };
