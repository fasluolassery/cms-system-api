import { z } from "zod";

export const TestimonialItemDtoSchema = z.object({
  id: z.string().uuid(),
  testimonialsId: z.string().uuid(),
  content: z.string(),
  authorName: z.string(),
  authorTitle: z.string().nullable(),
  mediaAssetId: z.string().nullable(),
  rating: z.number().nullable(),
  sortOrder: z.number(),
  isActive: z.boolean(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const TestimonialsDtoSchema = z.object({
  id: z.string().uuid(),
  pageSectionId: z.string().uuid(),
  title: z.string(),
  subtitle: z.string().nullable(),
  isActive: z.boolean(),
  createdBy: z.string(),
  updatedBy: z.string().nullable(),
  createdAt: z.date(),
  updatedAt: z.date(),
  items: z.array(TestimonialItemDtoSchema),
});

export const TestimonialsIdParamsSchema = z.object({
  id: z.string().uuid(),
});

export const PageSectionIdParamsSchema = z.object({
  pageSectionId: z.string().uuid(),
});

export type TestimonialsDto = z.infer<typeof TestimonialsDtoSchema>;
export type TestimonialItemDto = z.infer<typeof TestimonialItemDtoSchema>;
