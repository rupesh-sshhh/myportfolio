import { defineCollection, z } from 'astro:content';

// Content Collections provide a schema-validated, file-based CMS.
// Posts live as Markdown files under src/content/blog/ and are rendered at build time.
const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string(),
    category: z.string(),
    tags: z.array(z.string()).default([])
  })
});

export const collections = { blog };
