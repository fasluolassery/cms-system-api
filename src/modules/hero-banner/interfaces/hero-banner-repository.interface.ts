import type { HeroBanner, Prisma } from "@prisma/client";

export interface IHeroBannerRepository {
  create(data: Prisma.HeroBannerCreateInput): Promise<HeroBanner>;
  findById(id: string): Promise<HeroBanner | null>;
  findByPageSectionId(pageSectionId: string): Promise<HeroBanner | null>;
  update(id: string, data: Prisma.HeroBannerUpdateInput): Promise<HeroBanner>;
  delete(id: string): Promise<HeroBanner>;
}
