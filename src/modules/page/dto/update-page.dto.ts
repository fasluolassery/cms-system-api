import { z } from "zod";
import { PageStatus } from "@prisma/client";

import { seoMetadataSchema } from "./create-page.dto";

export const updatePageSchema = z.object({
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .min(3, { message: "Slug must be at least 3 characters long" })
    .max(100, { message: "Slug cannot exceed 100 characters" })
    .regex(/^[a-z0-9-]+$/, {
      message: "Slug can only contain lowercase letters, numbers, and hyphens",
    })
    .optional(),
  title: z
    .string()
    .trim()
    .min(3, { message: "Title must be at least 3 characters long" })
    .max(255, { message: "Title cannot exceed 255 characters" })
    .optional(),
  status: z.enum(Object.values(PageStatus)).optional(),
  isHomepage: z.boolean().optional(),
  seoMetadata: seoMetadataSchema.optional(),
});

export type UpdatePageDto = z.infer<typeof updatePageSchema>;
