import { z } from "zod";

export const CreateFeaturedCategoryItemSchema = z.object({
  title: z.string().min(1, "Item title is required"),
  description: z.string().optional(),
  imageUrl: z.string().url("Invalid image URL"),
  slug: z.string().optional(),
  sortOrder: z.number().int().min(0),
  isActive: z.boolean().default(true),
});

export const CreateFeaturedCategoriesSchema = z.object({
  pageSectionId: z.string().uuid("Invalid page section ID"),
  title: z.string().min(1, "Title is required"),
  subtitle: z.string().optional(),
  isActive: z.boolean().default(true),
  items: z.array(CreateFeaturedCategoryItemSchema).min(1, "At least one item is required"),
});

export type CreateFeaturedCategoriesDto = z.infer<typeof CreateFeaturedCategoriesSchema>;
export type CreateFeaturedCategoryItemDto = z.infer<typeof CreateFeaturedCategoryItemSchema>;
