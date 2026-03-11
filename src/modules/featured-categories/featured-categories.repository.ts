import { injectable, inject } from "inversify";
import { PrismaClient, FeaturedCategories, Prisma, FeaturedCategoryItem } from "@prisma/client";
import { TYPES } from "../../constants/types";
import { IFeaturedCategoriesRepository } from "./interfaces";

@injectable()
export class FeaturedCategoriesRepository implements IFeaturedCategoriesRepository {
  constructor(@inject(TYPES.PrismaService) private _prisma: PrismaClient) {}

  async create(
    data: Prisma.FeaturedCategoriesCreateInput,
  ): Promise<FeaturedCategories & { items: FeaturedCategoryItem[] }> {
    return this._prisma.featuredCategories.create({
      data,
      include: { items: true },
    });
  }

  async findById(
    id: string,
  ): Promise<(FeaturedCategories & { items: FeaturedCategoryItem[] }) | null> {
    return this._prisma.featuredCategories.findUnique({
      where: { id },
      include: { items: { orderBy: { sortOrder: "asc" } } },
    });
  }

  async findByPageSectionId(
    pageSectionId: string,
  ): Promise<(FeaturedCategories & { items: FeaturedCategoryItem[] }) | null> {
    return this._prisma.featuredCategories.findUnique({
      where: { pageSectionId },
      include: { items: { orderBy: { sortOrder: "asc" } } },
    });
  }

  async update(
    id: string,
    data: Prisma.FeaturedCategoriesUpdateInput,
  ): Promise<FeaturedCategories & { items: FeaturedCategoryItem[] }> {
    return this._prisma.featuredCategories.update({
      where: { id },
      data,
      include: { items: true },
    });
  }

  async delete(id: string): Promise<void> {
    await this._prisma.featuredCategories.delete({ where: { id } });
  }
}
