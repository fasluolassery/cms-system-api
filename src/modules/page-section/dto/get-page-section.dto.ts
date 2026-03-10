import { z } from "zod";

export const PageIdParamsSchema = z.object({
  pageId: z.uuid({ message: "Invalid page ID format" }),
});

export const PageSectionIdParamsSchema = z.object({
  pageId: z.uuid({ message: "Invalid page ID format" }),
  sectionId: z.uuid({ message: "Invalid section ID format" }),
});

export type PageIdParams = z.infer<typeof PageIdParamsSchema>;
export type PageSectionIdParams = z.infer<typeof PageSectionIdParamsSchema>;
