import { z } from "zod";

export const FaqItemDtoSchema = z.object({
  id: z.string().uuid(),
  faqId: z.string().uuid(),
  question: z.string(),
  answer: z.string(),
  sortOrder: z.number(),
  isActive: z.boolean(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const FaqDtoSchema = z.object({
  id: z.string().uuid(),
  pageSectionId: z.string().uuid(),
  title: z.string(),
  subtitle: z.string().nullable(),
  isActive: z.boolean(),
  createdBy: z.string(),
  updatedBy: z.string().nullable(),
  createdAt: z.date(),
  updatedAt: z.date(),
  items: z.array(FaqItemDtoSchema),
});

export const FaqIdParamsSchema = z.object({
  id: z.string().uuid(),
});

export const PageSectionIdParamsSchema = z.object({
  pageSectionId: z.string().uuid(),
});

export type FaqDto = z.infer<typeof FaqDtoSchema>;
export type FaqItemDto = z.infer<typeof FaqItemDtoSchema>;
