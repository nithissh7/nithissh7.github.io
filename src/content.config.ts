import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";
import config from "@/config";

export const BLOG_PATH = "src/content/posts";

const posts = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: `./${BLOG_PATH}` }),
  schema: ({ image }) =>
    z.object({
      author: z.string().default(config.site.author),
      pubDatetime: z.date(),
      modDatetime: z.date().optional().nullable(),
      title: z.string(),
      featured: z.boolean().optional(),
      draft: z.boolean().optional(),
      tags: z.array(z.string()).default(["others"]),
      ogImage: image().or(z.string()).optional(),
      description: z.string(),
      canonicalURL: z.string().optional(),
      hideEditPost: z.boolean().optional(),
      hideToc: z.boolean().optional(),
      // An empty value means "not set", so the site timezone applies.
      timezone: z
        .string()
        .optional()
        .transform(tz => tz || undefined),
    }),
});

const cves = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/cves" }),
  schema: z.object({
    cveId: z.string(),
    title: z.string(),
    severity: z.enum(["Critical", "High", "Medium", "Low", "Informational"]),
    cvssScore: z.number().min(0).max(10).optional(),
    cvssVector: z.string().optional(),
    // Who assigned cvssScore, e.g. "Patchstack (CNA)" or "NVD".
    cvssSource: z.string().optional(),
    // Score assigned by a third party (e.g. CISA ADP) when the vendor publishes none.
    externalCvss: z
      .object({ score: z.number().min(0).max(10), source: z.string() })
      .optional(),
    // The vendor's own severity wording, e.g. Mozilla's "moderate".
    vendorRating: z.string().optional(),
    affectedProduct: z.string(),
    vendor: z.string().optional(),
    pubDate: z.coerce.date(),
    status: z
      .enum(["Published", "Reserved", "Rejected", "Disputed"])
      .default("Published"),
    references: z.array(z.string()).optional(),
    description: z.string(),
    draft: z.boolean().default(false),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/pages" }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    ogImage: z.string().optional(),
    canonicalURL: z.string().optional(),
  }),
});

export const collections = { posts, cves, pages };
