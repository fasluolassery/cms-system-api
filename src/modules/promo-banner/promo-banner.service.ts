import { inject, injectable } from "inversify";
import { ResponseMessages, TYPES } from "../../constants";
import { CreatePromoBannerDto, PromoBannerDto, UpdatePromoBannerDto } from "./dto";
import { IPromoBannerRepository, IPromoBannerService } from "./interfaces";
import { NotFoundError, ConflictError, BadRequestError } from "../../shared/errors";
import { mapToPromoBannerDto } from "./mappers/promo-banner.mapper";
import { IPageSectionRepository } from "../page-section/interfaces";
import { excludeUndefined } from "../../shared/utils";
import { Prisma } from "@prisma/client";

@injectable()
export class PromoBannerService implements IPromoBannerService {
  constructor(
    @inject(TYPES.PromoBannerRepository) private repo: IPromoBannerRepository,
    @inject(TYPES.PageSectionRepository) private pageSectionRepo: IPageSectionRepository,
  ) {}

  async create(data: CreatePromoBannerDto, userId: string): Promise<PromoBannerDto> {
    const pageSection = await this.pageSectionRepo.findById(data.pageSectionId);
    if (!pageSection) {
      throw new NotFoundError(ResponseMessages.PAGE_SECTION.SECTION_NOT_FOUND);
    }

    if (pageSection.type !== "PromoBanner") {
      throw new BadRequestError(ResponseMessages.PROMO_BANNER.INVALID_SECTION_TYPE);
    }

    const existing = await this.repo.findByPageSectionId(data.pageSectionId);
    if (existing) {
      throw new ConflictError(ResponseMessages.PROMO_BANNER.ALREADY_EXISTS);
    }

    const { pageSectionId, imageUrl, ...bannerData } = data;

    const createInput: Prisma.PromoBannerCreateInput = {
      ...excludeUndefined(bannerData),
      createdBy: userId,
      pageSection: { connect: { id: pageSectionId } },
      mediaAsset: { connect: { id: imageUrl } },
    } as Prisma.PromoBannerCreateInput;

    const created = await this.repo.create(createInput);
    return mapToPromoBannerDto(created);
  }

  async getById(id: string): Promise<PromoBannerDto> {
    const banner = await this.repo.findById(id);
    if (!banner) {
      throw new NotFoundError(ResponseMessages.PROMO_BANNER.BANNER_NOT_FOUND);
    }
    return mapToPromoBannerDto(banner);
  }

  async getByPageSectionId(pageSectionId: string): Promise<PromoBannerDto> {
    const banner = await this.repo.findByPageSectionId(pageSectionId);
    if (!banner) {
      throw new NotFoundError(ResponseMessages.PROMO_BANNER.BANNER_NOT_FOUND);
    }
    return mapToPromoBannerDto(banner);
  }

  async update(id: string, data: UpdatePromoBannerDto, userId: string): Promise<PromoBannerDto> {
    const existing = await this.repo.findById(id);
    if (!existing) {
      throw new NotFoundError(ResponseMessages.PROMO_BANNER.BANNER_NOT_FOUND);
    }

    const { imageUrl, ...bannerData } = data;

    const updateInput: Prisma.PromoBannerUpdateInput = {
      ...excludeUndefined(bannerData),
      updatedBy: userId,
      mediaAsset: { connect: { id: imageUrl ? imageUrl : existing.mediaAssetId } },
    } as Prisma.PromoBannerUpdateInput;

    const updated = await this.repo.update(id, updateInput);
    return mapToPromoBannerDto(updated);
  }

  async delete(id: string): Promise<void> {
    const existing = await this.repo.findById(id);
    if (!existing) {
      throw new NotFoundError(ResponseMessages.PROMO_BANNER.BANNER_NOT_FOUND);
    }
    await this.repo.delete(id);
  }
}
