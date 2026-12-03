import { defineContentConfig, defineCollection, z } from '@nuxt/content'

// Lightbi (Hugo) frontmatter, normalized to lowercase keys.
// Hugo is case-insensitive about frontmatter keys, so the migrated
// content was normalized (Title -> title, Date -> date, Image -> image, ...).
const postSchema = z.object({
  title: z.string(),
  date: z.coerce.date(),
  lastmod: z.coerce.date().optional(),
  description: z.string().optional(),
  subtitle: z.string().optional(),
  tags: z.array(z.string()).optional().default([]),
  image: z.string().optional(),
  video: z.string().optional(),
  bigimg: z.string().optional(),
  draft: z.boolean().optional().default(false),
  featured: z.boolean().optional().default(false),
  // NOTE: `toc` is a reserved field in Nuxt Content (the generated
  // table-of-contents), so the Hugo per-page toc flag is not mapped here.
  comments: z.boolean().optional(),
})

export default defineContentConfig({
  collections: {
    posts: defineCollection({
      type: 'page',
      source: { include: 'posts/**/*.md', prefix: '/posts' },
      schema: postSchema,
    }),
    notes: defineCollection({
      type: 'page',
      source: { include: 'notes/**/*.md', prefix: '/notes' },
      schema: postSchema,
    }),
    pages: defineCollection({
      type: 'page',
      source: { include: '*.md', prefix: '/' },
      schema: z.object({
        title: z.string(),
        description: z.string().optional(),
        subtitle: z.string().optional(),
        image: z.string().optional(),
        draft: z.boolean().optional().default(false),
  featured: z.boolean().optional().default(false),
      }),
    }),
  },
})
