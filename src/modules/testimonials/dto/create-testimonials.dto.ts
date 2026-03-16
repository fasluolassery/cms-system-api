import { z } from "zod";

export const CreateTestimonialItemSchema = z.object({
  content: z.string().min(1, "Testimonial content is required"),
  authorName: z.string().min(1, "Author name is required"),
  authorTitle: z.string().optional(),
  mediaAssetId: z.string().uuid("Invalid media asset ID").optional(),
  rating: z.number().int().min(1).max(5).default(5),
  sortOrder: z.number().int().min(0),
  isActive: z.boolean().default(true),
});

export const CreateTestimonialsSchema = z.object({
  pageSectionId: z.string().uuid("Invalid page section ID"),
  title: z.string().min(1, "Title is required"),
  subtitle: z.string().optional(),
  isActive: z.boolean().default(true),
  items: z.array(CreateTestimonialItemSchema).min(1, "At least one testimonial is required"),
});

export type CreateTestimonialsDto = z.infer<typeof CreateTestimonialsSchema>;
export type CreateTestimonialItemDto = z.infer<typeof CreateTestimonialItemSchema>;
