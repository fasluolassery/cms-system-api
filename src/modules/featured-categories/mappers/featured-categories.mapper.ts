import type { FeaturedCategories, FeaturedCategoryItem } from "@prisma/client";
import type { FeaturedCategoriesDto, FeaturedCategoryItemDto } from "../dto";

export const mapToFeaturedCategoryItemDto = (
  item: FeaturedCategoryItem,
): FeaturedCategoryItemDto => {
  return {
    id: item.id,
    featuredCategoriesId: item.featuredCategoriesId,
    title: item.title,
    description: item.description,
    imageUrl: item.mediaAssetId,
    slug: item.slug,
    sortOrder: item.sortOrder,
    isActive: item.isActive,
    createdAt: item.createdAt,
    updatedAt: item.updatedAt,
  };
};

export const mapToFeaturedCategoriesDto = (
  data: FeaturedCategories & { items: FeaturedCategoryItem[] },
): FeaturedCategoriesDto => {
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
    items: data.items.map(mapToFeaturedCategoryItemDto),
  };
};
