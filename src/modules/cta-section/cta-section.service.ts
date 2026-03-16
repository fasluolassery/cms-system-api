import { inject, injectable } from "inversify";
import { ResponseMessages, TYPES } from "../../constants";
import { CreateCtaSectionDto, CtaSectionDto, UpdateCtaSectionDto } from "./dto";
import { ICtaSectionRepository, ICtaSectionService } from "./interfaces";
import { NotFoundError, ConflictError, BadRequestError } from "../../shared/errors";
import { mapToCtaSectionDto } from "./mappers/cta-section.mapper";
import { IPageSectionRepository } from "../page-section/interfaces";
import { excludeUndefined } from "../../shared/utils";
import { Prisma } from "@prisma/client";

@injectable()
export class CtaSectionService implements ICtaSectionService {
  constructor(
    @inject(TYPES.CtaSectionRepository) private repo: ICtaSectionRepository,
    @inject(TYPES.PageSectionRepository) private pageSectionRepo: IPageSectionRepository,
  ) {}

  async create(data: CreateCtaSectionDto, userId: string): Promise<CtaSectionDto> {
    const pageSection = await this.pageSectionRepo.findById(data.pageSectionId);
    if (!pageSection) {
      throw new NotFoundError(ResponseMessages.PAGE_SECTION.SECTION_NOT_FOUND);
    }

    if (pageSection.type !== "CtaSection") {
      throw new BadRequestError(ResponseMessages.CTA_SECTION.INVALID_SECTION_TYPE);
    }

    const existing = await this.repo.findByPageSectionId(data.pageSectionId);
    if (existing) {
      throw new ConflictError(ResponseMessages.CTA_SECTION.ALREADY_EXISTS);
    }

    const { pageSectionId, mediaAssetId, ...sectionData } = data;

    const createInput: Prisma.CtaSectionCreateInput = {
      ...excludeUndefined(sectionData),
      createdBy: userId,
      pageSection: { connect: { id: pageSectionId } },
      ...(mediaAssetId && { mediaAsset: { connect: { id: mediaAssetId } } }),
    } as Prisma.CtaSectionCreateInput;

    const created = await this.repo.create(createInput);
    return mapToCtaSectionDto(created);
  }

  async getById(id: string): Promise<CtaSectionDto> {
    const section = await this.repo.findById(id);
    if (!section) {
      throw new NotFoundError(ResponseMessages.CTA_SECTION.SECTION_NOT_FOUND);
    }
    return mapToCtaSectionDto(section);
  }

  async getByPageSectionId(pageSectionId: string): Promise<CtaSectionDto> {
    const section = await this.repo.findByPageSectionId(pageSectionId);
    if (!section) {
      throw new NotFoundError(ResponseMessages.CTA_SECTION.SECTION_NOT_FOUND);
    }
    return mapToCtaSectionDto(section);
  }

  async update(id: string, data: UpdateCtaSectionDto, userId: string): Promise<CtaSectionDto> {
    const existing = await this.repo.findById(id);
    if (!existing) {
      throw new NotFoundError(ResponseMessages.CTA_SECTION.SECTION_NOT_FOUND);
    }

    const { mediaAssetId, ...sectionData } = data;

    const updateInput: Prisma.CtaSectionUpdateInput = {
      ...excludeUndefined(sectionData),
      updatedBy: userId,
      ...(mediaAssetId !== undefined && {
        mediaAsset: mediaAssetId ? { connect: { id: mediaAssetId } } : { disconnect: true },
      }),
    } as Prisma.CtaSectionUpdateInput;

    const updated = await this.repo.update(id, updateInput);
    return mapToCtaSectionDto(updated);
  }

  async delete(id: string): Promise<void> {
    const existing = await this.repo.findById(id);
    if (!existing) {
      throw new NotFoundError(ResponseMessages.CTA_SECTION.SECTION_NOT_FOUND);
    }
    await this.repo.delete(id);
  }
}
