import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const imageSchema = z.object({
  src: z.string(),
  alt: z.string(),
  caption: z.string().optional(),
  hero: z.boolean().default(false),
});

const blog = defineCollection({
  loader: glob({ base: "./src/content/blog", pattern: "**/*.{md,mdx}" }),
  schema: () =>
    z.object({
      draft: z.boolean().default(false),
      title: z.string(),
      description: z.string().max(160),
      date: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      featured: z.boolean().default(false),
      category: z.enum([
        "Automatización",
        "Desarrollo Web",
        "Diseño",
        "Google Workspace",
        "Tutoriales",
        "Casos de Éxito",
      ]),
      readingTime: z.number(),
      author: z.string().default("Tinya Code Team"),
      tags: z.array(z.string()).default([]),
      images: z.array(imageSchema).min(1),
      seoTitle: z.string().optional(),
      canonicalUrl: z.string().optional(),
    }),
});

const projects = defineCollection({
  loader: glob({ base: "./src/content/projects", pattern: "**/*.{md,mdx}" }),
  schema: () =>
    z.object({
      title: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      heroImage: z.string().optional(),
      secondaryImage: z.string().optional(),
      category: z.string(),
      client: z.string().optional(),
      technologies: z.array(z.string()),
      size: z.enum(["featured", "secondary", "small"]).default("secondary"),
      type: z.enum(["web", "tienda", "software", "excel"]).default("web"),
      demo: z.string().url().optional(),
      preview: z.string().optional(),
      imageLayout: z.enum(["side-by-side", "stacked", "reversed", "grid", "asymmetric"]).default("side-by-side"),
      images: z.array(z.object({
        src: z.string(),
        alt: z.string().optional(),
        caption: z.string().optional()
      })).optional(),
      galleryLayout: z.enum(["grid", "carousel"]).default("grid"),
      galleryDirection: z.enum(["left", "right"]).default("left"),
      gallerySpeed: z.number().default(40),
      draft: z.boolean().default(false),
    }),
});

export const collections = { blog, projects };
