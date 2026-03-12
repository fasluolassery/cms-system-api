import type { CtaSection } from "@prisma/client";
import type { CtaSectionDto } from "../dto";

export const mapToCtaSectionDto = (section: CtaSection): CtaSectionDto => {
  return {
    id: section.id,
    pageSectionId: section.pageSectionId,
    title: section.title,
    description: section.description,
    buttonText: section.buttonText,
    buttonUrl: section.buttonUrl,
    backgroundImageUrl: section.backgroundImageUrl,
    isActive: section.isActive,
    createdBy: section.createdBy,
    updatedBy: section.updatedBy,
    createdAt: section.createdAt,
    updatedAt: section.updatedAt,
  };
};
