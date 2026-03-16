import { z } from "zod";

export const CreatePromoBannerSchema = z.object({
  pageSectionId: z.uuid("Invalid page section ID"),
  title: z.string().min(1, "Title is required"),
  description: z.string().optional(),
  imageUrl: z.uuid("Invalid image ID"),
  buttonText: z.string().optional(),
  buttonLink: z.url("Invalid button link URL").optional(),
  isActive: z.boolean().default(true),
});

export type CreatePromoBannerDto = z.infer<typeof CreatePromoBannerSchema>;
