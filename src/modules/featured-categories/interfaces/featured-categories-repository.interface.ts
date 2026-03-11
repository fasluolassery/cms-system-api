import type { FeaturedCategories, Prisma, FeaturedCategoryItem } from "@prisma/client";

export interface IFeaturedCategoriesRepository {
  create(
    data: Prisma.FeaturedCategoriesCreateInput,
  ): Promise<FeaturedCategories & { items: FeaturedCategoryItem[] }>;
  findById(id: string): Promise<(FeaturedCategories & { items: FeaturedCategoryItem[] }) | null>;
  findByPageSectionId(
    pageSectionId: string,
  ): Promise<(FeaturedCategories & { items: FeaturedCategoryItem[] }) | null>;
  update(
    id: string,
    data: Prisma.FeaturedCategoriesUpdateInput,
  ): Promise<FeaturedCategories & { items: FeaturedCategoryItem[] }>;
  delete(id: string): Promise<void>;
}
