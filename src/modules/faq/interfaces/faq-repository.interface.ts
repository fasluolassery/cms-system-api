import type { Faq, Prisma, FaqItem } from "@prisma/client";

export interface IFaqRepository {
  create(data: Prisma.FaqCreateInput): Promise<Faq & { items: FaqItem[] }>;
  findById(id: string): Promise<(Faq & { items: FaqItem[] }) | null>;
  findByPageSectionId(pageSectionId: string): Promise<(Faq & { items: FaqItem[] }) | null>;
  update(id: string, data: Prisma.FaqUpdateInput): Promise<Faq & { items: FaqItem[] }>;
  delete(id: string): Promise<void>;
}
