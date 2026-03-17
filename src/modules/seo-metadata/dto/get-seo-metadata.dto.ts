import { z } from "zod";

export const SeoMetadataDtoSchema = z.object({
  id: z.string().uuid(),
  pageId: z.string().uuid(),
  metaTitle: z.string().nullable(),
  metaDescription: z.string().nullable(),
  metaKeywords: z.string().nullable(),
  ogTitle: z.string().nullable(),
  ogDescription: z.string().nullable(),
  ogMediaAssetId: z.string().uuid().nullable(),
  twitterCard: z.string().nullable(),
  twitterTitle: z.string().nullable(),
  twitterDescription: z.string().nullable(),
  twitterMediaAssetId: z.string().uuid().nullable(),
  canonicalUrl: z.string().nullable(),
  noIndex: z.boolean(),
  noFollow: z.boolean(),
  createdBy: z.string(),
  updatedBy: z.string().nullable(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type SeoMetadataDto = z.infer<typeof SeoMetadataDtoSchema>;

export const SeoMetadataIdParamsSchema = z.object({
  id: z.string().uuid(),
});

export const PageIdParamsSchema = z.object({
  pageId: z.string().uuid(),
});
