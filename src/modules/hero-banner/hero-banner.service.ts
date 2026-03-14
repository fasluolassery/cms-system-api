import { inject, injectable } from "inversify";
import { ResponseMessages, TYPES } from "../../constants";
import { CreateHeroBannerDto, HeroBannerDto, UpdateHeroBannerDto } from "./dto";
import { IHeroBannerRepository, IHeroBannerService } from "./interfaces";
import { NotFoundError, ConflictError, BadRequestError } from "../../shared/errors";
import { mapToHeroBannerDto } from "./mappers/hero-banner.mapper";
import { IPageSectionRepository } from "../page-section/interfaces";
import { excludeUndefined } from "../../shared/utils";
import { PageSectionType, Prisma } from "@prisma/client";

@injectable()
export class HeroBannerService implements IHeroBannerService {
  constructor(
    @inject(TYPES.HeroBannerRepository) private heroBannerRepository: IHeroBannerRepository,
    @inject(TYPES.PageSectionRepository) private pageSectionRepository: IPageSectionRepository,
  ) {}

  async createHeroBanner(data: CreateHeroBannerDto, userId: string): Promise<HeroBannerDto> {
    const pageSection = await this.pageSectionRepository.findById(data.pageSectionId);
    if (!pageSection) {
      throw new NotFoundError(ResponseMessages.PAGE_SECTION.SECTION_NOT_FOUND);
    }

    if (pageSection.type !== PageSectionType.HeroBanner) {
      throw new BadRequestError(ResponseMessages.HERO_BANNER.INVALID_SECTION_TYPE);
    }

    if (!pageSection.isActive) {
      throw new BadRequestError(ResponseMessages.PAGE_SECTION.SECTION_INACTIVE);
    }

    const existingBanner = await this.heroBannerRepository.findByPageSectionId(data.pageSectionId);
    if (existingBanner) {
      throw new ConflictError(ResponseMessages.HERO_BANNER.ALREADY_EXISTS);
    }

    const { pageSectionId, desktopImage, mobileImage, ...bannerData } = data;

    const createInput: Prisma.HeroBannerCreateInput = {
      ...excludeUndefined(bannerData),
      createdBy: userId,
      pageSection: { connect: { id: pageSectionId } },
      desktopImage: { connect: { id: desktopImage } },

      ...(mobileImage && {
        mobileImage: {
          connect: { id: mobileImage },
        },
      }),
    } as Prisma.HeroBannerCreateInput;

    const banner = await this.heroBannerRepository.create(createInput);

    return mapToHeroBannerDto(banner);
  }

  async getHeroBannerById(id: string): Promise<HeroBannerDto> {
    const banner = await this.heroBannerRepository.findById(id);
    if (!banner) {
      throw new NotFoundError(ResponseMessages.HERO_BANNER.BANNER_NOT_FOUND);
    }
    return mapToHeroBannerDto(banner);
  }

  async getHeroBannerByPageSectionId(pageSectionId: string): Promise<HeroBannerDto> {
    const banner = await this.heroBannerRepository.findByPageSectionId(pageSectionId);
    if (!banner) {
      throw new NotFoundError(ResponseMessages.HERO_BANNER.BANNER_NOT_FOUND);
    }
    return mapToHeroBannerDto(banner);
  }

  async updateHeroBanner(
    id: string,
    data: UpdateHeroBannerDto,
    userId: string,
  ): Promise<HeroBannerDto> {
    const banner = await this.heroBannerRepository.findById(id);
    if (!banner) {
      throw new NotFoundError(ResponseMessages.HERO_BANNER.BANNER_NOT_FOUND);
    }

    const { mobileImage, desktopImage } = data;

    const updateInput: Prisma.HeroBannerUpdateInput = {
      ...excludeUndefined(data),
      updatedBy: userId,
      ...(desktopImage && {
        desktopImage: {
          connect: { id: desktopImage },
        },

        ...(mobileImage && {
          mobileImage: {
            connect: { id: mobileImage },
          },
        }),
      }),
    } as Prisma.HeroBannerUpdateInput;

    const updatedBanner = await this.heroBannerRepository.update(id, updateInput);

    return mapToHeroBannerDto(updatedBanner);
  }

  async deleteHeroBanner(id: string): Promise<void> {
    const banner = await this.heroBannerRepository.findById(id);
    if (!banner) {
      throw new NotFoundError(ResponseMessages.HERO_BANNER.BANNER_NOT_FOUND);
    }
    await this.heroBannerRepository.delete(id);
  }
}
