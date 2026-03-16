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
import { PageSectionType, Prisma } from "@prisma/client";
import { IMediaRepository } from "../media/interfaces";

@injectable()
export class FeaturedCategoriesService implements IFeaturedCategoriesService {
  constructor(
    @inject(TYPES.FeaturedCategoriesRepository) private repo: IFeaturedCategoriesRepository,
    @inject(TYPES.PageSectionRepository) private pageSectionRepo: IPageSectionRepository,
    @inject(TYPES.MediaRepository) private mediaAssetRepo: IMediaRepository,
  ) {}

  async create(data: CreateFeaturedCategoriesDto, userId: string): Promise<FeaturedCategoriesDto> {
    const pageSection = await this.pageSectionRepo.findById(data.pageSectionId);
    if (!pageSection) {
      throw new NotFoundError(ResponseMessages.PAGE_SECTION.SECTION_NOT_FOUND);
    }

    if (pageSection.type !== PageSectionType.FeaturedCategories) {
      throw new BadRequestError(ResponseMessages.FEATURED_CATEGORIES.INVALID_SECTION_TYPE);
    }

    const existing = await this.repo.findByPageSectionId(data.pageSectionId);
    if (existing) {
      throw new ConflictError(ResponseMessages.FEATURED_CATEGORIES.ALREADY_EXISTS);
    }

    const { pageSectionId, items, ...categoriesData } = data;

    // 4. Prevent duplicate sortOrder inside request
    const sortOrders = items.map((item) => item.sortOrder);
    const uniqueSortOrders = new Set(sortOrders);

    if (uniqueSortOrders.size !== sortOrders.length) {
      throw new BadRequestError(ResponseMessages.FEATURED_CATEGORIES.DUPLICATE_SORT_ORDER);
    }

    // Ensure media assets exist
    const mediaIds = items.map((item) => item.imageUrl);
    const uniqueMediaIds = [...new Set(mediaIds)];

    const mediaAssets = await this.mediaAssetRepo.findManyByIds(uniqueMediaIds);

    if (mediaAssets.length !== uniqueMediaIds.length) {
      throw new NotFoundError(ResponseMessages.MEDIA.NOT_FOUND);
    }

    const createInput: Prisma.FeaturedCategoriesCreateInput = {
      ...excludeUndefined(categoriesData),
      createdBy: userId,
      pageSection: { connect: { id: pageSectionId } },
      items: {
        create: items.map((item) => {
          const { imageUrl, ...rest } = item;

          return {
            ...excludeUndefined(rest),

            mediaAsset: {
              connect: {
                id: imageUrl,
              },
            },
          };
        }),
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
      updatedBy: userId,
    };

    // ---- explicit field mapping (safe for exactOptionalPropertyTypes)
    if (categoriesData.title !== undefined) updateInput.title = categoriesData.title;
    if (categoriesData.subtitle !== undefined) updateInput.subtitle = categoriesData.subtitle;
    if (categoriesData.isActive !== undefined) updateInput.isActive = categoriesData.isActive;

    // ---- items handling
    if (items) {
      if (items.length === 0) {
        throw new BadRequestError(ResponseMessages.FEATURED_CATEGORIES.ITEM_REQUIRED);
      }

      const sortOrders = items.map((i) => i.sortOrder);
      const uniqueSortOrders = new Set(sortOrders);

      if (uniqueSortOrders.size !== sortOrders.length) {
        throw new BadRequestError(ResponseMessages.FEATURED_CATEGORIES.DUPLICATE_SORT_ORDER);
      }

      for (const item of items) {
        if (!item.title || !item.imageUrl || item.sortOrder === undefined) {
          throw new BadRequestError(ResponseMessages.FEATURED_CATEGORIES.ITEMS_REQUIRED);
        }
      }

      const mediaIds = [...new Set(items.map((i) => i.imageUrl!))];
      const mediaAssets = await this.mediaAssetRepo.findManyByIds(mediaIds);

      if (mediaAssets.length !== mediaIds.length) {
        throw new NotFoundError(ResponseMessages.MEDIA.NOT_FOUND);
      }

      const createItems: Prisma.FeaturedCategoryItemCreateWithoutFeaturedCategoriesInput[] =
        items.map((item) => ({
          title: item.title!,
          description: item.description ?? null,
          slug: item.slug ?? null,
          sortOrder: item.sortOrder!,
          isActive: item.isActive ?? true,
          mediaAsset: {
            connect: { id: item.imageUrl! },
          },
        }));

      updateInput.items = {
        deleteMany: {
          featuredCategoriesId: id,
        },
        create: createItems,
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
