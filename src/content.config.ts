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
    detail: z.object({
      x: z.number().min(0).max(100),
      y: z.number().min(0).max(100),
      lensX: z.number().min(21).max(79),
      lensY: z.number().min(21).max(79),
      observation: text,
    }).optional(),
    interpretation: text,
    note: z.object({
      heading: text,
      paragraphs: z.array(text).min(1),
    }).optional(),
    ordinaryExplanation: text,
    locationLabel: text.optional(),
    capturedAt: z.iso.date().optional(),
    publishedAt: z.iso.date().optional(),
    credit: text.optional(),
    sourceUrl: z.url({ protocol: /^https?$/ }).optional(),
    license: text.optional(),
    licenseUrl: z.url({ protocol: /^https$/ }).optional(),
    changes: text.optional(),
    permissionNote: text.optional(),
    sortOrder: z.number().int(),
  }).refine(r => !r.license || (r.licenseUrl && r.sourceUrl), {
    message: "Include the licenseUrl and sourceUrl for a licensed photograph.",
  }),
});

export const collections = { evidence };
