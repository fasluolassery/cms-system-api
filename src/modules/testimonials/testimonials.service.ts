import { inject, injectable } from "inversify";
import { ResponseMessages, TYPES } from "../../constants";
import { CreateTestimonialsDto, TestimonialsDto, UpdateTestimonialsDto } from "./dto";
import { ITestimonialsRepository, ITestimonialsService } from "./interfaces";
import { NotFoundError, ConflictError, BadRequestError } from "../../shared/errors";
import { mapToTestimonialsDto } from "./mappers/testimonials.mapper";
import { IPageSectionRepository } from "../page-section/interfaces";
import { excludeUndefined } from "../../shared/utils";
import { Prisma } from "@prisma/client";

@injectable()
export class TestimonialsService implements ITestimonialsService {
  constructor(
    @inject(TYPES.TestimonialsRepository) private repo: ITestimonialsRepository,
    @inject(TYPES.PageSectionRepository) private pageSectionRepo: IPageSectionRepository,
  ) {}

  async create(data: CreateTestimonialsDto, userId: string): Promise<TestimonialsDto> {
    const pageSection = await this.pageSectionRepo.findById(data.pageSectionId);
    if (!pageSection) {
      throw new NotFoundError(ResponseMessages.PAGE_SECTION.SECTION_NOT_FOUND);
    }

    if (pageSection.type !== "Testimonial") {
      throw new BadRequestError(ResponseMessages.TESTIMONIALS.INVALID_SECTION_TYPE);
    }

    const existing = await this.repo.findByPageSectionId(data.pageSectionId);
    if (existing) {
      throw new ConflictError(ResponseMessages.TESTIMONIALS.ALREADY_EXISTS);
    }

    const { pageSectionId, items, ...testimonialsData } = data;

    const createInput: Prisma.TestimonialsCreateInput = {
      ...excludeUndefined(testimonialsData),
      createdBy: userId,
      pageSection: { connect: { id: pageSectionId } },
      items: {
        create: items.map(
          (item) => excludeUndefined(item) as Prisma.TestimonialItemCreateWithoutTestimonialsInput,
        ),
      },
    } as Prisma.TestimonialsCreateInput;

    const created = await this.repo.create(createInput);
    return mapToTestimonialsDto(created);
  }

  async getById(id: string): Promise<TestimonialsDto> {
    const testimonials = await this.repo.findById(id);
    if (!testimonials) {
      throw new NotFoundError(ResponseMessages.TESTIMONIALS.TESTIMONIALS_NOT_FOUND);
    }
    return mapToTestimonialsDto(testimonials);
  }

  async getByPageSectionId(pageSectionId: string): Promise<TestimonialsDto> {
    const testimonials = await this.repo.findByPageSectionId(pageSectionId);
    if (!testimonials) {
      throw new NotFoundError(ResponseMessages.TESTIMONIALS.TESTIMONIALS_NOT_FOUND);
    }
    return mapToTestimonialsDto(testimonials);
  }

  async update(id: string, data: UpdateTestimonialsDto, userId: string): Promise<TestimonialsDto> {
    const existing = await this.repo.findById(id);
    if (!existing) {
      throw new NotFoundError(ResponseMessages.TESTIMONIALS.TESTIMONIALS_NOT_FOUND);
    }

    const { items, ...testimonialsData } = data;

    const updateInput: Prisma.TestimonialsUpdateInput = {
      ...excludeUndefined(testimonialsData),
      updatedBy: userId,
    } as Prisma.TestimonialsUpdateInput;

    if (items) {
      updateInput.items = {
        deleteMany: {}, // Delete all existing items
        create: items.map((item) => {
          const { id: itemId, ...itemData } = item;

          // Find existing item to merge if ID provided
          const existingItem = itemId ? existing.items.find((i) => i.id === itemId) : undefined;

          const mergedItem = {
            content: itemData.content ?? existingItem?.content,
            authorName: itemData.authorName ?? existingItem?.authorName,
            authorTitle:
              itemData.authorTitle !== undefined ? itemData.authorTitle : existingItem?.authorTitle,
            mediaAssetId:
              itemData.mediaAssetId !== undefined
                ? itemData.mediaAssetId
                : existingItem?.mediaAssetId,
            rating: itemData.rating !== undefined ? itemData.rating : existingItem?.rating,
            sortOrder: itemData.sortOrder ?? existingItem?.sortOrder,
            isActive: itemData.isActive !== undefined ? itemData.isActive : existingItem?.isActive,
          };

          if (!mergedItem.content || !mergedItem.authorName || mergedItem.sortOrder === undefined) {
            throw new BadRequestError(
              "Each testimonial item must have content, authorName, and sortOrder",
            );
          }

          return mergedItem as Prisma.TestimonialItemCreateWithoutTestimonialsInput;
        }),
      };
    }

    const updated = await this.repo.update(id, updateInput);
    return mapToTestimonialsDto(updated);
  }

  async delete(id: string): Promise<void> {
    const existing = await this.repo.findById(id);
    if (!existing) {
      throw new NotFoundError(ResponseMessages.TESTIMONIALS.TESTIMONIALS_NOT_FOUND);
    }
    await this.repo.delete(id);
  }
}
