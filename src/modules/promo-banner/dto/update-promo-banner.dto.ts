import { z } from "zod";

export const UpdatePromoBannerSchema = z.object({
  title: z.string().min(1).optional(),
  description: z.string().optional(),
  imageUrl: z.uuid().optional(),
  buttonText: z.string().optional(),
  buttonLink: z.url().optional(),
  isActive: z.boolean().optional(),
});

export type UpdatePromoBannerDto = z.infer<typeof UpdatePromoBannerSchema>;
