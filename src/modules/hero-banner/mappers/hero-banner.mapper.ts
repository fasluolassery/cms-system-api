import type { HeroBanner } from "@prisma/client";
import type { HeroBannerDto } from "../dto";

export const mapToHeroBannerDto = (banner: HeroBanner): HeroBannerDto => {
  return {
    id: banner.id,
    pageSectionId: banner.pageSectionId,
    title: banner.title,
    subtitle: banner.subtitle,
    desktopImage: banner.desktopMediaAssetId,
    mobileImage: banner.mobileMediaAssetId,
    buttonText: banner.buttonText,
    buttonUrl: banner.buttonUrl,
    isActive: banner.isActive,
    createdBy: banner.createdBy,
    updatedBy: banner.updatedBy,
    createdAt: banner.createdAt,
    updatedAt: banner.updatedAt,
  };
};
