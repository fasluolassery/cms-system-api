import { z } from "zod";
import { CreateFaqItemSchema } from "./create-faq.dto";

export const UpdateFaqItemSchema = CreateFaqItemSchema.partial().extend({
  id: z.string().uuid().optional(),
});

export const UpdateFaqSchema = z.object({
  title: z.string().min(1).optional(),
  subtitle: z.string().optional(),
  isActive: z.boolean().optional(),
  items: z.array(UpdateFaqItemSchema).optional(),
});

export type UpdateFaqDto = z.infer<typeof UpdateFaqSchema>;
export type UpdateFaqItemDto = z.infer<typeof UpdateFaqItemSchema>;
