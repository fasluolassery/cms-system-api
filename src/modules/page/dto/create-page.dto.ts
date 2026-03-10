import { z } from "zod";
import { PageStatus } from "@prisma/client";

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
  description: z
    .string({ message: "Description must be a string" })
    .trim()
    .max(2000, { message: "Description cannot exceed 2000 characters" })
    .optional(),
  status: z
    .enum(Object.values(PageStatus))
    .optional()
    .default(PageStatus.Draft)
    .refine((val) => Object.values(PageStatus).includes(val), { message: "Invalid status value" }),
  template: z
    .string()
    .trim()
    .max(100, { message: "Template name cannot exceed 100 characters" })
    .optional()
    .default("default"),
  isHomepage: z.boolean().optional().default(false),
  scheduledPublishAt: z.preprocess(
    (val) => (val ? new Date(val as string) : undefined),
    z.date({ message: "Scheduled publish date must be a valid date" }).optional(),
  ),
});

export type CreatePageDto = z.infer<typeof createPageSchema>;
