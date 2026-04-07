import { z } from "zod";
import { PageStatus } from "@prisma/client";

export const seoMetadataSchema = z.object({
  metaTitle: z.string().trim().max(100).optional(),
  metaDescription: z.string().trim().max(255).optional(),
  metaKeywords: z.string().trim().max(255).optional(),
  ogTitle: z.string().trim().max(100).optional(),
  ogDescription: z.string().trim().max(255).optional(),
  ogMediaAssetId: z.string().uuid().optional(),
  twitterCard: z.string().trim().max(50).optional(),
  twitterTitle: z.string().trim().max(100).optional(),
  twitterDescription: z.string().trim().max(255).optional(),
  twitterMediaAssetId: z.string().uuid().optional(),
  canonicalUrl: z.string().url().optional(),
  noIndex: z.boolean().optional().default(false),
  noFollow: z.boolean().optional().default(false),
});

export const createPageSchema = z.object({
  slug: z
    .string({ message: "Slug is required" })
    .trim()
    .toLowerCase()
    .min(3, { message: "Slug must be at least 3 characters long" })
    .max(100, { message: "Slug cannot exceed 100 characters" })
    .regex(/^[a-z0-9-]+$/, {
      message: "Slug can only contain lowercase letters, numbers, and hyphens",
    }),
  title: z
    .string({ message: "Title is required" })
    .trim()
    .min(3, { message: "Title must be at least 3 characters long" })
    .max(255, { message: "Title cannot exceed 255 characters" }),
  status: z
    .enum(Object.values(PageStatus))
    .optional()
    .default(PageStatus.Draft)
    .refine((val) => Object.values(PageStatus).includes(val), { message: "Invalid status value" }),
  isHomepage: z.boolean().optional().default(false),
  seoMetadata: seoMetadataSchema.optional(),
});

export type CreatePageDto = z.infer<typeof createPageSchema>;
