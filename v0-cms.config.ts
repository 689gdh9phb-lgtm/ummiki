import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    stories: defineCollection({
      label: 'Истории',
      schema: z.object({
        title: z.string().min(1),
        category: z.enum(['honesty', 'kindness', 'family', 'self', 'gratitude']),
        readingTime: z.string().min(1),
        image: fields.image(),
        imageAlt: z.string().min(1),
        questions: z.array(z.string().min(1)).length(3),
        status: z.enum(['draft', 'published']).default('published'),
        sortOrder: z.number().int().default(1),
      }),
    }),
  },
})
