import { z } from "zod";
import { PageStatus } from "@prisma/client";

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
  description: z
    .string()
    .trim()
    .max(2000, { message: "Description cannot exceed 2000 characters" })
    .optional(),
  status: z.enum(Object.values(PageStatus)).optional(),
  template: z
    .string()
    .trim()
    .max(100, { message: "Template name cannot exceed 100 characters" })
    .optional(),
  isHomepage: z.boolean().optional(),
  scheduledPublishAt: z.preprocess(
    (val) => (val ? new Date(val as string) : undefined),
    z.date({ message: "Scheduled publish date must be a valid date" }).optional(),
  ),
});

export type UpdatePageDto = z.infer<typeof updatePageSchema>;
