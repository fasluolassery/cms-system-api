import { z } from "zod";

export const FeaturedCategoryItemDtoSchema = z.object({
  id: z.string().uuid(),
  featuredCategoriesId: z.string().uuid(),
  title: z.string(),
  description: z.string().nullable(),
  imageUrl: z.string(),
  slug: z.string().nullable(),
  sortOrder: z.number(),
  isActive: z.boolean(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const FeaturedCategoriesDtoSchema = z.object({
  id: z.string().uuid(),
  pageSectionId: z.string().uuid(),
  title: z.string(),
  subtitle: z.string().nullable(),
  isActive: z.boolean(),
  createdBy: z.string(),
  updatedBy: z.string().nullable(),
  createdAt: z.date(),
  updatedAt: z.date(),
  items: z.array(FeaturedCategoryItemDtoSchema),
});

export const FeaturedCategoriesIdParamsSchema = z.object({
  id: z.string().uuid(),
});

export const PageSectionIdParamsSchema = z.object({
  pageSectionId: z.string().uuid(),
});

export type FeaturedCategoriesDto = z.infer<typeof FeaturedCategoriesDtoSchema>;
export type FeaturedCategoryItemDto = z.infer<typeof FeaturedCategoryItemDtoSchema>;
