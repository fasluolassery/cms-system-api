import type { PromoBanner } from "@prisma/client";
import type { PromoBannerDto } from "../dto";

export const mapToPromoBannerDto = (banner: PromoBanner): PromoBannerDto => {
  return {
    id: banner.id,
    pageSectionId: banner.pageSectionId,
    title: banner.title,
    description: banner.description,
    imageUrl: banner.mediaAssetId,
    buttonText: banner.buttonText,
    buttonLink: banner.buttonLink,
    isActive: banner.isActive,
    createdBy: banner.createdBy,
    updatedBy: banner.updatedBy,
    createdAt: banner.createdAt,
    updatedAt: banner.updatedAt,
  };
};
