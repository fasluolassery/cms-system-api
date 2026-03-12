import type { Testimonials, Prisma, TestimonialItem } from "@prisma/client";

export interface ITestimonialsRepository {
  create(
    data: Prisma.TestimonialsCreateInput,
  ): Promise<Testimonials & { items: TestimonialItem[] }>;
  findById(id: string): Promise<(Testimonials & { items: TestimonialItem[] }) | null>;
  findByPageSectionId(
    pageSectionId: string,
  ): Promise<(Testimonials & { items: TestimonialItem[] }) | null>;
  update(
    id: string,
    data: Prisma.TestimonialsUpdateInput,
  ): Promise<Testimonials & { items: TestimonialItem[] }>;
  delete(id: string): Promise<void>;
}
