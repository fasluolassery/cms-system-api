import type { Testimonials, TestimonialItem } from "@prisma/client";
import type { TestimonialsDto, TestimonialItemDto } from "../dto";

export const mapToTestimonialItemDto = (item: TestimonialItem): TestimonialItemDto => {
  return {
    id: item.id,
    testimonialsId: item.testimonialsId,
    content: item.content,
    authorName: item.authorName,
    authorTitle: item.authorTitle,
    mediaAssetId: item.mediaAssetId,
    rating: item.rating,
    sortOrder: item.sortOrder,
    isActive: item.isActive,
    createdAt: item.createdAt,
    updatedAt: item.updatedAt,
  };
};

export const mapToTestimonialsDto = (
  data: Testimonials & { items: TestimonialItem[] },
): TestimonialsDto => {
  return {
    id: data.id,
    pageSectionId: data.pageSectionId,
    title: data.title,
    subtitle: data.subtitle,
    isActive: data.isActive,
    createdBy: data.createdBy,
    updatedBy: data.updatedBy,
    createdAt: data.createdAt,
    updatedAt: data.updatedAt,
    items: data.items.map(mapToTestimonialItemDto),
  };
};
