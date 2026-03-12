import { inject, injectable } from "inversify";
import { ResponseMessages, TYPES } from "../../constants";
import {
  CreateFeaturedCategoriesDto,
  FeaturedCategoriesDto,
  UpdateFeaturedCategoriesDto,
} from "./dto";
import { IFeaturedCategoriesRepository, IFeaturedCategoriesService } from "./interfaces";
import { NotFoundError, ConflictError, BadRequestError } from "../../shared/errors";
import { mapToFeaturedCategoriesDto } from "./mappers/featured-categories.mapper";
import { IPageSectionRepository } from "../page-section/interfaces";
import { excludeUndefined } from "../../shared/utils";
import { Prisma } from "@prisma/client";

@injectable()
export class FeaturedCategoriesService implements IFeaturedCategoriesService {
  constructor(
    @inject(TYPES.FeaturedCategoriesRepository) private repo: IFeaturedCategoriesRepository,
    @inject(TYPES.PageSectionRepository) private pageSectionRepo: IPageSectionRepository,
  ) {}

  async create(data: CreateFeaturedCategoriesDto, userId: string): Promise<FeaturedCategoriesDto> {
    const pageSection = await this.pageSectionRepo.findById(data.pageSectionId);
    if (!pageSection) {
      throw new NotFoundError(ResponseMessages.PAGE_SECTION.SECTION_NOT_FOUND);
    }

    if (pageSection.type !== "FeaturedCategories") {
      throw new BadRequestError(ResponseMessages.FEATURED_CATEGORIES.INVALID_SECTION_TYPE);
    }

    const existing = await this.repo.findByPageSectionId(data.pageSectionId);
    if (existing) {
      throw new ConflictError(ResponseMessages.FEATURED_CATEGORIES.ALREADY_EXISTS);
    }

    const { pageSectionId, items, ...categoriesData } = data;

    const createInput: Prisma.FeaturedCategoriesCreateInput = {
      ...excludeUndefined(categoriesData),
      createdBy: userId,
      pageSection: { connect: { id: pageSectionId } },
      items: {
        create: items.map(
          (item) =>
            excludeUndefined(
              item,
            ) as Prisma.FeaturedCategoryItemCreateWithoutFeaturedCategoriesInput,
        ),
      },
    } as Prisma.FeaturedCategoriesCreateInput;

    const created = await this.repo.create(createInput);
    return mapToFeaturedCategoriesDto(created);
  }

  async getById(id: string): Promise<FeaturedCategoriesDto> {
    const categories = await this.repo.findById(id);
    if (!categories) {
      throw new NotFoundError(ResponseMessages.FEATURED_CATEGORIES.CATEGORIES_NOT_FOUND);
    }
    return mapToFeaturedCategoriesDto(categories);
  }

  async getByPageSectionId(pageSectionId: string): Promise<FeaturedCategoriesDto> {
    const categories = await this.repo.findByPageSectionId(pageSectionId);
    if (!categories) {
      throw new NotFoundError(ResponseMessages.FEATURED_CATEGORIES.CATEGORIES_NOT_FOUND);
    }
    return mapToFeaturedCategoriesDto(categories);
  }

  async update(
    id: string,
    data: UpdateFeaturedCategoriesDto,
    userId: string,
  ): Promise<FeaturedCategoriesDto> {
    const existing = await this.repo.findById(id);
    if (!existing) {
      throw new NotFoundError(ResponseMessages.FEATURED_CATEGORIES.CATEGORIES_NOT_FOUND);
    }

    const { items, ...categoriesData } = data;

    const updateInput: Prisma.FeaturedCategoriesUpdateInput = {
      ...excludeUndefined(categoriesData),
      updatedBy: userId,
    } as Prisma.FeaturedCategoriesUpdateInput;

    if (items) {
      updateInput.items = {
        deleteMany: {}, // Delete all existing items
        create: items.map((item) => {
          const { id: itemId, ...itemData } = item;

          // Find existing item to merge if ID provided
          const existingItem = itemId ? existing.items.find((i) => i.id === itemId) : undefined;

          const mergedItem = {
            title: itemData.title ?? existingItem?.title,
            imageUrl: itemData.imageUrl ?? existingItem?.imageUrl,
            description:
              itemData.description !== undefined ? itemData.description : existingItem?.description,
            slug: itemData.slug !== undefined ? itemData.slug : existingItem?.slug,
            sortOrder: itemData.sortOrder ?? existingItem?.sortOrder,
            isActive: itemData.isActive !== undefined ? itemData.isActive : existingItem?.isActive,
          };

          if (!mergedItem.title || !mergedItem.imageUrl || mergedItem.sortOrder === undefined) {
            throw new BadRequestError(
              "Each category item must have title, imageUrl, and sortOrder",
            );
          }

          return mergedItem as Prisma.FeaturedCategoryItemCreateWithoutFeaturedCategoriesInput;
        }),
      };
    }

    const updated = await this.repo.update(id, updateInput);
    return mapToFeaturedCategoriesDto(updated);
  }

  async delete(id: string): Promise<void> {
    const existing = await this.repo.findById(id);
    if (!existing) {
      throw new NotFoundError(ResponseMessages.FEATURED_CATEGORIES.CATEGORIES_NOT_FOUND);
    }
    await this.repo.delete(id);
  }
}
