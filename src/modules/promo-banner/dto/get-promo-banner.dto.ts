import { z } from "zod";

export const PromoBannerDtoSchema = z.object({
  id: z.string().uuid(),
  pageSectionId: z.string().uuid(),
  title: z.string(),
  description: z.string().nullable(),
  imageUrl: z.string(),
  buttonText: z.string().nullable(),
  buttonLink: z.string().nullable(),
  isActive: z.boolean(),
  createdBy: z.string(),
  updatedBy: z.string().nullable(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const PromoBannerIdParamsSchema = z.object({
  id: z.string().uuid(),
});

export const PageSectionIdParamsSchema = z.object({
  pageSectionId: z.string().uuid(),
});

export type PromoBannerDto = z.infer<typeof PromoBannerDtoSchema>;
