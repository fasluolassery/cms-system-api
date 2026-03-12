import { z } from "zod";

export const CtaSectionDtoSchema = z.object({
  id: z.string().uuid(),
  pageSectionId: z.string().uuid(),
  title: z.string(),
  description: z.string().nullable(),
  buttonText: z.string().nullable(),
  buttonUrl: z.string().nullable(),
  backgroundImageUrl: z.string().nullable(),
  isActive: z.boolean(),
  createdBy: z.string(),
  updatedBy: z.string().nullable(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const CtaSectionIdParamsSchema = z.object({
  id: z.string().uuid(),
});

export const PageSectionIdParamsSchema = z.object({
  pageSectionId: z.string().uuid(),
});

export type CtaSectionDto = z.infer<typeof CtaSectionDtoSchema>;
