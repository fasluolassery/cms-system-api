import { z } from "zod";
import { PageSectionType } from "@prisma/client";

export const updatePageSectionSchema = z.object({
  type: z.enum(PageSectionType, { message: "Invalid section type" }).optional(),
  sortOrder: z.number({ message: "Sort order must be a number" }).int().nonnegative().optional(),
  isActive: z.boolean().optional(),
  data: z.record(z.string(), z.any()).optional(),
});

export type UpdatePageSectionDto = z.infer<typeof updatePageSectionSchema>;
