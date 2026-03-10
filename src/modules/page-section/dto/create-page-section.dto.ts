import { z } from "zod";
import { PageSectionType } from "@prisma/client";

export const createPageSectionSchema = z.object({
  type: z.enum(PageSectionType, { message: "Invalid section type" }),
  sortOrder: z.number({ message: "Sort order must be a number" }).int().nonnegative(),
  isActive: z.boolean().optional().default(true),
  data: z.record(z.string(), z.any()).optional().default({}),
});

export type CreatePageSectionDto = z.infer<typeof createPageSectionSchema>;
