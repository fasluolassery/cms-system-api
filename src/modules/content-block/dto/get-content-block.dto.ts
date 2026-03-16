import { z } from "zod";

export const ContentBlockDtoSchema = z.object({
  id: z.string().uuid(),
  pageSectionId: z.string().uuid(),
  title: z.string(),
  subtitle: z.string().nullable(),
  content: z.string(),
  mediaAssetId: z.string().nullable(),
  imagePosition: z.enum(["Left", "Right"]),
  buttonText: z.string().nullable(),
  buttonUrl: z.string().nullable(),
  isActive: z.boolean(),
  createdBy: z.string(),
  updatedBy: z.string().nullable(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const ContentBlockIdParamsSchema = z.object({
  id: z.string().uuid(),
});

export const PageSectionIdParamsSchema = z.object({
  pageSectionId: z.string().uuid(),
});

export type ContentBlockDto = z.infer<typeof ContentBlockDtoSchema>;
