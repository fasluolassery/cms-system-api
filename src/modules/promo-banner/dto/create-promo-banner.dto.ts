import { z } from "zod";

export const CreatePromoBannerSchema = z.object({
  pageSectionId: z.string().uuid("Invalid page section ID"),
  title: z.string().min(1, "Title is required"),
  description: z.string().optional(),
  imageUrl: z.string().url("Invalid image URL"),
  buttonText: z.string().optional(),
  buttonLink: z.string().url("Invalid button link URL").optional(),
  isActive: z.boolean().default(true),
});

export type CreatePromoBannerDto = z.infer<typeof CreatePromoBannerSchema>;
