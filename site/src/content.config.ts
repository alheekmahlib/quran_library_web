import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'

// docs/<lang>/<slug>.md — الإنجليزية مولَّدة من README، وبقية اللغات ترجمات (المرحلة 4)
const docs = defineCollection({
  loader: glob({ pattern: '*/*.md', base: './src/content/docs' }),
  schema: z.object({
    title: z.string(),
    order: z.number(),
    anchor: z.string(),
    version: z.string(),
    /** بصمة النص الإنجليزي؛ في الترجمات = بصمة الأصل الذي تُرجم منه */
    sourceHash: z.string(),
    /** ترجمة آلية لم يراجعها إنسان بعد (يظهر فوقها تنبيه) */
    machine: z.boolean().default(false)
  })
})

export const collections = { docs }
