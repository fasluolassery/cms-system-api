import type { Faq, FaqItem } from "@prisma/client";
import type { FaqDto, FaqItemDto } from "../dto";

export const mapToFaqItemDto = (item: FaqItem): FaqItemDto => {
  return {
    id: item.id,
    faqId: item.faqId,
    question: item.question,
    answer: item.answer,
    sortOrder: item.sortOrder,
    isActive: item.isActive,
    createdAt: item.createdAt,
    updatedAt: item.updatedAt,
  };
};

export const mapToFaqDto = (data: Faq & { items: FaqItem[] }): FaqDto => {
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
    items: data.items.map(mapToFaqItemDto),
  };
};
