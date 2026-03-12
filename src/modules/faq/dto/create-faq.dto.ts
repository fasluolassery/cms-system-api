import { z } from "zod";

export const CreateFaqItemSchema = z.object({
  question: z.string().min(1, "Question is required"),
  answer: z.string().min(1, "Answer is required"),
  sortOrder: z.number().int().min(0),
  isActive: z.boolean().default(true),
});

export const CreateFaqSchema = z.object({
  pageSectionId: z.string().uuid("Invalid page section ID"),
  title: z.string().min(1, "Title is required"),
  subtitle: z.string().optional(),
  isActive: z.boolean().default(true),
  items: z.array(CreateFaqItemSchema).min(1, "At least one FAQ item is required"),
});

export type CreateFaqDto = z.infer<typeof CreateFaqSchema>;
export type CreateFaqItemDto = z.infer<typeof CreateFaqItemSchema>;
