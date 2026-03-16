import { z } from "zod";

export const UpdateCtaSectionSchema = z.object({
  title: z.string().min(1).optional(),
  description: z.string().optional(),
  buttonText: z.string().optional(),
  buttonUrl: z.string().url().optional(),
  mediaAssetId: z.string().uuid().optional(),
  isActive: z.boolean().optional(),
});

export type UpdateCtaSectionDto = z.infer<typeof UpdateCtaSectionSchema>;
