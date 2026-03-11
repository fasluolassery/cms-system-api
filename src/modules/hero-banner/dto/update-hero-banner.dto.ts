import { z } from "zod";

export const UpdateHeroBannerSchema = z.object({
  title: z.string().min(1, "Title is required").optional(),
  subtitle: z.string().optional(),
  desktopImage: z.string().url("Invalid desktop image URL").optional(),
  mobileImage: z.string().url("Invalid mobile image URL").optional(),
  buttonText: z.string().optional(),
  buttonUrl: z.string().url("Invalid button URL").optional(),
  isActive: z.boolean().optional(),
});

export type UpdateHeroBannerDto = z.infer<typeof UpdateHeroBannerSchema>;
