import { z } from "zod";
import { CreateTestimonialItemSchema } from "./create-testimonials.dto";

export const UpdateTestimonialItemSchema = CreateTestimonialItemSchema.partial().extend({
  id: z.string().uuid().optional(),
});

export const UpdateTestimonialsSchema = z.object({
  title: z.string().min(1).optional(),
  subtitle: z.string().optional(),
  isActive: z.boolean().optional(),
  items: z.array(UpdateTestimonialItemSchema).optional(),
});

export type UpdateTestimonialsDto = z.infer<typeof UpdateTestimonialsSchema>;
export type UpdateTestimonialItemDto = z.infer<typeof UpdateTestimonialItemSchema>;
