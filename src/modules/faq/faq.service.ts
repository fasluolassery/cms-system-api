import { inject, injectable } from "inversify";
import { ResponseMessages, TYPES } from "../../constants";
import { CreateFaqDto, FaqDto, UpdateFaqDto } from "./dto";
import { IFaqRepository, IFaqService } from "./interfaces";
import { NotFoundError, ConflictError, BadRequestError } from "../../shared/errors";
import { mapToFaqDto } from "./mappers/faq.mapper";
import { IPageSectionRepository } from "../page-section/interfaces";
import { excludeUndefined } from "../../shared/utils";
import { Prisma } from "@prisma/client";

@injectable()
export class FaqService implements IFaqService {
  constructor(
    @inject(TYPES.FaqRepository) private repo: IFaqRepository,
    @inject(TYPES.PageSectionRepository) private pageSectionRepo: IPageSectionRepository,
  ) {}

  async create(data: CreateFaqDto, userId: string): Promise<FaqDto> {
    const pageSection = await this.pageSectionRepo.findById(data.pageSectionId);
    if (!pageSection) {
      throw new NotFoundError(ResponseMessages.PAGE_SECTION.SECTION_NOT_FOUND);
    }

    if (pageSection.type !== "Faq") {
      throw new BadRequestError(ResponseMessages.FAQ.INVALID_SECTION_TYPE);
    }

    const existing = await this.repo.findByPageSectionId(data.pageSectionId);
    if (existing) {
      throw new ConflictError(ResponseMessages.FAQ.ALREADY_EXISTS);
    }

    const { pageSectionId, items, ...faqData } = data;

    const createInput: Prisma.FaqCreateInput = {
      ...excludeUndefined(faqData),
      createdBy: userId,
      pageSection: { connect: { id: pageSectionId } },
      items: {
        create: items.map((item) => excludeUndefined(item) as Prisma.FaqItemCreateWithoutFaqInput),
      },
    } as Prisma.FaqCreateInput;

    const created = await this.repo.create(createInput);
    return mapToFaqDto(created);
  }

  async getById(id: string): Promise<FaqDto> {
    const faq = await this.repo.findById(id);
    if (!faq) {
      throw new NotFoundError(ResponseMessages.FAQ.FAQ_NOT_FOUND);
    }
    return mapToFaqDto(faq);
  }

  async getByPageSectionId(pageSectionId: string): Promise<FaqDto> {
    const faq = await this.repo.findByPageSectionId(pageSectionId);
    if (!faq) {
      throw new NotFoundError(ResponseMessages.FAQ.FAQ_NOT_FOUND);
    }
    return mapToFaqDto(faq);
  }

  async update(id: string, data: UpdateFaqDto, userId: string): Promise<FaqDto> {
    const existing = await this.repo.findById(id);
    if (!existing) {
      throw new NotFoundError(ResponseMessages.FAQ.FAQ_NOT_FOUND);
    }

    const { items, ...faqData } = data;

    const updateInput: Prisma.FaqUpdateInput = {
      ...excludeUndefined(faqData),
      updatedBy: userId,
    } as Prisma.FaqUpdateInput;

    if (items) {
      updateInput.items = {
        deleteMany: {}, // Delete all existing items
        create: items.map((item) => {
          const { id: itemId, ...itemData } = item;

          // Find existing item to merge if ID provided
          const existingItem = itemId ? existing.items.find((i) => i.id === itemId) : undefined;

          const mergedItem = {
            question: itemData.question ?? existingItem?.question,
            answer: itemData.answer ?? existingItem?.answer,
            sortOrder: itemData.sortOrder ?? existingItem?.sortOrder,
            isActive: itemData.isActive !== undefined ? itemData.isActive : existingItem?.isActive,
          };

          if (!mergedItem.question || !mergedItem.answer || mergedItem.sortOrder === undefined) {
            throw new BadRequestError("Each FAQ item must have a question, answer, and sortOrder");
          }

          return mergedItem as Prisma.FaqItemCreateWithoutFaqInput;
        }),
      };
    }

    const updated = await this.repo.update(id, updateInput);
    return mapToFaqDto(updated);
  }

  async delete(id: string): Promise<void> {
    const existing = await this.repo.findById(id);
    if (!existing) {
      throw new NotFoundError(ResponseMessages.FAQ.FAQ_NOT_FOUND);
    }
    await this.repo.delete(id);
  }
}
