import type { SeoMetadata } from "@prisma/client";
import type { SeoMetadataDto } from "../dto";

export const mapToSeoMetadataDto = (metadata: SeoMetadata): SeoMetadataDto => {
  return {
    id: metadata.id,
    pageId: metadata.pageId,
    metaTitle: metadata.metaTitle,
    metaDescription: metadata.metaDescription,
    metaKeywords: metadata.metaKeywords,
    ogTitle: metadata.ogTitle,
    ogDescription: metadata.ogDescription,
    ogMediaAssetId: metadata.ogMediaAssetId,
    twitterCard: metadata.twitterCard,
    twitterTitle: metadata.twitterTitle,
    twitterDescription: metadata.twitterDescription,
    twitterMediaAssetId: metadata.twitterMediaAssetId,
    canonicalUrl: metadata.canonicalUrl,
    noIndex: metadata.noIndex,
    noFollow: metadata.noFollow,
    createdBy: metadata.createdBy,
    updatedBy: metadata.updatedBy,
    createdAt: metadata.createdAt,
    updatedAt: metadata.updatedAt,
  };
};
