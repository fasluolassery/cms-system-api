import { z } from "zod";

export const CreateSeoMetadataSchema = z.object({
  pageId: z.string().uuid({ message: "Invalid page ID" }),
  metaTitle: z
    .string()
    .trim()
    .max(70, { message: "Meta title cannot exceed 70 characters" })
    .optional(),
  metaDescription: z
    .string()
    .trim()
    .max(160, { message: "Meta description cannot exceed 160 characters" })
    .optional(),
  metaKeywords: z
    .string()
    .trim()
    .max(255, { message: "Meta keywords cannot exceed 255 characters" })
    .optional(),
  ogTitle: z.string().trim().max(95).optional(),
  ogDescription: z.string().trim().max(200).optional(),
  ogMediaAssetId: z.string().uuid().optional(),
  twitterCard: z.string().trim().max(50).optional(),
  twitterTitle: z.string().trim().max(70).optional(),
  twitterDescription: z.string().trim().max(200).optional(),
  twitterMediaAssetId: z.string().uuid().optional(),
  canonicalUrl: z.string().url().optional(),
  noIndex: z.boolean().optional().default(false),
  noFollow: z.boolean().optional().default(false),
});

export type CreateSeoMetadataDto = z.infer<typeof CreateSeoMetadataSchema>;
