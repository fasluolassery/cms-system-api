import { z } from "zod";

export const HeroBannerDtoSchema = z.object({
  id: z.uuid(),
  pageSectionId: z.uuid(),
  title: z.string(),
  subtitle: z.string().nullable(),
  desktopImage: z.string(),
  mobileImage: z.string().nullable(),
  buttonText: z.string().nullable(),
  buttonUrl: z.string().nullable(),
  createdBy: z.string(),
  updatedBy: z.string().nullable(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type HeroBannerDto = z.infer<typeof HeroBannerDtoSchema>;

export const HeroBannerIdParamsSchema = z.object({
  id: z.uuid(),
});

export const PageSectionIdParamsSchema = z.object({
  pageSectionId: z.uuid(),
});
