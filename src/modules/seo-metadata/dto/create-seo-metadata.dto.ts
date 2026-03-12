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
  ogTitle: z
    .string()
    .trim()
    .max(95, { message: "Open Graph title cannot exceed 95 characters" })
    .optional(),
  ogDescription: z
    .string()
    .trim()
    .max(200, { message: "Open Graph description cannot exceed 200 characters" })
    .optional(),
  ogImage: z
    .string()
    .url({ message: "Open Graph image must be a valid URL" })
    .optional(),
  twitterCard: z
    .string()
    .trim()
    .max(50, { message: "Twitter card type cannot exceed 50 characters" })
    .optional(),
  twitterTitle: z
    .string()
    .trim()
    .max(70, { message: "Twitter title cannot exceed 70 characters" })
    .optional(),
  twitterDescription: z
    .string()
    .trim()
    .max(200, { message: "Twitter description cannot exceed 200 characters" })
    .optional(),
  twitterImage: z
    .string()
    .url({ message: "Twitter image must be a valid URL" })
    .optional(),
  canonicalUrl: z
    .string()
    .url({ message: "Canonical URL must be a valid URL" })
    .optional(),
  noIndex: z.boolean().optional().default(false),
  noFollow: z.boolean().optional().default(false),
});

export type CreateSeoMetadataDto = z.infer<typeof CreateSeoMetadataSchema>;

