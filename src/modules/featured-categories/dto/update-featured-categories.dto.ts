import { z } from "zod";
import { CreateFeaturedCategoryItemSchema } from "./create-featured-categories.dto";

export const UpdateFeaturedCategoryItemSchema = CreateFeaturedCategoryItemSchema.partial().extend({
  id: z.string().uuid().optional(),
});

export const UpdateFeaturedCategoriesSchema = z.object({
  title: z.string().min(1).optional(),
  subtitle: z.string().optional(),
  isActive: z.boolean().optional(),
  items: z.array(UpdateFeaturedCategoryItemSchema).optional(),
});

export type UpdateFeaturedCategoriesDto = z.infer<typeof UpdateFeaturedCategoriesSchema>;
export type UpdateFeaturedCategoryItemDto = z.infer<typeof UpdateFeaturedCategoryItemSchema>;
