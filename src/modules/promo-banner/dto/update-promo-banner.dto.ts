import { z } from "zod";

export const UpdatePromoBannerSchema = z.object({
  title: z.string().min(1).optional(),
  description: z.string().optional(),
  imageUrl: z.string().url().optional(),
  buttonText: z.string().optional(),
  buttonLink: z.string().url().optional(),
  isActive: z.boolean().optional(),
});

export type UpdatePromoBannerDto = z.infer<typeof UpdatePromoBannerSchema>;
