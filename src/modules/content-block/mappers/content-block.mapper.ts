import type { ContentBlock } from "@prisma/client";
import type { ContentBlockDto } from "../dto";

export const mapToContentBlockDto = (block: ContentBlock): ContentBlockDto => {
  return {
    id: block.id,
    pageSectionId: block.pageSectionId,
    title: block.title,
    subtitle: block.subtitle,
    content: block.content,
    mediaAssetId: block.mediaAssetId,
    imagePosition: block.imagePosition as "Left" | "Right",
    buttonText: block.buttonText,
    buttonUrl: block.buttonUrl,
    isActive: block.isActive,
    createdBy: block.createdBy,
    updatedBy: block.updatedBy,
    createdAt: block.createdAt,
    updatedAt: block.updatedAt,
  };
};
