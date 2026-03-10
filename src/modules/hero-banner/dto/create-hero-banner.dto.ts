import { z } from "zod";

export const CreateHeroBannerSchema = z.object({
  pageSectionId: z.uuid({ message: "Invalid page section ID" }),
  title: z.string().min(1, "Title is required"),
  subtitle: z.string().optional(),
  desktopImage: z.string().url({ message: "Invalid desktop image URL" }),
  mobileImage: z.string().url({ message: "Invalid mobile image URL" }).optional(),
  buttonText: z.string().optional(),
  buttonUrl: z.string().url({ message: "Invalid button URL" }).optional(),
  isActive: z.boolean().default(true),
});

export type CreateHeroBannerDto = z.infer<typeof CreateHeroBannerSchema>;
