import { z } from "zod";

export const PromoBannerDtoSchema = z.object({
  id: z.uuid(),
  pageSectionId: z.uuid(),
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
  id: z.uuid(),
});

export const PageSectionIdParamsSchema = z.object({
  pageSectionId: z.uuid(),
});

export type PromoBannerDto = z.infer<typeof PromoBannerDtoSchema>;
