/**
 * Content collections (Astro 5/6 Content Layer API).
 * Note: Astro 6 no longer reads the legacy `src/content/config.ts`; the config
 * lives at `src/content.config.ts`. Entries still live in `src/content/journeys/`.
 *
 * Files are plain Markdown + frontmatter so a Git-based CMS (TinaCMS, Decap,
 * Pages CMS) can edit them later without any restructuring.
 */
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { journeyStatuses, journeyTypes } from "./data/journeyMeta";

const journeys = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/journeys" }),
  schema: ({ image }) => z.object({
    title: z.string(),
    /** Card / detail cover photo. Path relative to the .md file, e.g. "../../assets/photos/retreat.jpg". */
    image: image().optional(),
    imageAlt: z.string().optional(),
    slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase-and-hyphens"),
    /** false = hidden everywhere (listings, home, detail page) without deleting the file. */
    enabled: z.boolean().default(true),
    status: z.enum(journeyStatuses).default("curating"),
    journeyType: z.enum(journeyTypes),
    durationLabel: z.string(), // e.g. "3 days / 2 nights"
    theme: z.string(), // e.g. "Nature & Wellness"
    departureHub: z.string(), // e.g. "Hyderabad"
    destination: z.string().optional(), // optional, for future domestic / international journeys
    transportNote: z.string().default("Comfortable transport"),
    summary: z.string(),
    rhythm: z.object({
      morning: z.string(),
      afternoon: z.string(),
      evening: z.string(),
    }),
    highlights: z.array(z.string()).default([]),
    stayNotes: z.string().optional(),
    diningNotes: z.string(),
    gallery: z
      .array(z.object({ src: z.string(), alt: z.string() }))
      .default([]),
    featured: z.boolean().default(false),
  }),
});

export const collections = { journeys };
