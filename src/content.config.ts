import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const text = z.string().trim().min(1);

const evidence = defineCollection({
  loader: glob({ base: "./src/content/evidence", pattern: "*.json" }),
  schema: ({ image }) => z.object({
    id: text,
    slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    title: text,
    publicationStatus: z.enum(["draft", "published"]),
    image: image().nullable(),
    imageAlt: text.optional(),
    imageDescription: text.optional(),
    interpretation: text,
    ordinaryExplanation: text,
    locationLabel: text.optional(),
    capturedAt: z.iso.date().optional(),
    publishedAt: z.iso.date().optional(),
    credit: text.optional(),
    sourceUrl: z.url({ protocol: /^https?$/ }).optional(),
    permissionNote: text.optional(),
    featured: z.boolean(),
    sortOrder: z.number().int(),
  }),
});

export const collections = { evidence };
