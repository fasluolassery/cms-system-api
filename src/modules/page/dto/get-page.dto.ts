import { z } from "zod";

export const GetPageByIdParamsSchema = z.object({
  pageId: z.uuid({ message: "Invalid page ID format" }),
});

export const GetPageBySlugParamsSchema = z.object({
  slug: z
    .string({ message: "Invalid slug format" })
    .trim()
    .min(3, { message: "Slug must be at least 3 characters long" })
    .max(100, { message: "Slug cannot exceed 100 characters" })
    .regex(/^[a-z0-9-]+$/, {
      message: "Slug can only contain lowercase letters, numbers, and hyphens",
    }),
});

export type GetPageByIdParams = z.infer<typeof GetPageByIdParamsSchema>;
export type GetPageBySlugParams = z.infer<typeof GetPageBySlugParamsSchema>;
