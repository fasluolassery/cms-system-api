import { z } from "zod";

export const UpdateContentBlockSchema = z.object({
  title: z.string().min(1).optional(),
  subtitle: z.string().optional(),
  content: z.string().min(1).optional(),
  mediaAssetId: z.string().uuid().optional(),
  imagePosition: z.enum(["Left", "Right"]).optional(),
  buttonText: z.string().optional(),
  buttonUrl: z.string().url().optional(),
  isActive: z.boolean().optional(),
});

export type UpdateContentBlockDto = z.infer<typeof UpdateContentBlockSchema>;
