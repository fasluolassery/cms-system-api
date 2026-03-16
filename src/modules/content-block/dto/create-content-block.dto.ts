import { z } from "zod";

export const CreateContentBlockSchema = z.object({
  pageSectionId: z.string().uuid("Invalid page section ID"),
  title: z.string().min(1, "Title is required"),
  subtitle: z.string().optional(),
  content: z.string().min(1, "Content is required"),
  mediaAssetId: z.string().uuid("Invalid media asset ID").optional(),
  imagePosition: z.enum(["Left", "Right"]).default("Left"),
  buttonText: z.string().optional(),
  buttonUrl: z.string().url("Invalid button URL").optional(),
  isActive: z.boolean().default(true),
});

export type CreateContentBlockDto = z.infer<typeof CreateContentBlockSchema>;
