import { z } from "zod";

export const CreateCtaSectionSchema = z.object({
  pageSectionId: z.string().uuid("Invalid page section ID"),
  title: z.string().min(1, "Title is required"),
  description: z.string().optional(),
  buttonText: z.string().optional(),
  buttonUrl: z.string().url("Invalid button URL").optional(),
  mediaAssetId: z.string().uuid("Invalid media asset ID").optional(),
  isActive: z.boolean().default(true),
});

export type CreateCtaSectionDto = z.infer<typeof CreateCtaSectionSchema>;
