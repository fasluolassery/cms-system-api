import type { PromoBanner, Prisma } from "@prisma/client";

export interface IPromoBannerRepository {
  create(data: Prisma.PromoBannerCreateInput): Promise<PromoBanner>;
  findById(id: string): Promise<PromoBanner | null>;
  findByPageSectionId(pageSectionId: string): Promise<PromoBanner | null>;
  update(id: string, data: Prisma.PromoBannerUpdateInput): Promise<PromoBanner>;
  delete(id: string): Promise<void>;
}
