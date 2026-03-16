import { inject, injectable } from "inversify";
import { ResponseMessages, TYPES } from "../../constants";
import { CreateContentBlockDto, ContentBlockDto, UpdateContentBlockDto } from "./dto";
import { IContentBlockRepository, IContentBlockService } from "./interfaces";
import { NotFoundError, ConflictError, BadRequestError } from "../../shared/errors";
import { mapToContentBlockDto } from "./mappers/content-block.mapper";
import { IPageSectionRepository } from "../page-section/interfaces";
import { excludeUndefined } from "../../shared/utils";
import { Prisma } from "@prisma/client";

@injectable()
export class ContentBlockService implements IContentBlockService {
  constructor(
    @inject(TYPES.ContentBlockRepository) private repo: IContentBlockRepository,
    @inject(TYPES.PageSectionRepository) private pageSectionRepo: IPageSectionRepository,
  ) {}

  async create(data: CreateContentBlockDto, userId: string): Promise<ContentBlockDto> {
    const pageSection = await this.pageSectionRepo.findById(data.pageSectionId);
    if (!pageSection) {
      throw new NotFoundError(ResponseMessages.PAGE_SECTION.SECTION_NOT_FOUND);
    }

    if (pageSection.type !== "ContentBlock") {
      throw new BadRequestError(ResponseMessages.CONTENT_BLOCK.INVALID_SECTION_TYPE);
    }

    const existing = await this.repo.findByPageSectionId(data.pageSectionId);
    if (existing) {
      throw new ConflictError(ResponseMessages.CONTENT_BLOCK.ALREADY_EXISTS);
    }

    const { pageSectionId, mediaAssetId, ...blockData } = data;

    const createInput: Prisma.ContentBlockCreateInput = {
      ...excludeUndefined(blockData),
      createdBy: userId,
      pageSection: { connect: { id: pageSectionId } },
      ...(mediaAssetId && { mediaAsset: { connect: { id: mediaAssetId } } }),
    } as Prisma.ContentBlockCreateInput;

    const created = await this.repo.create(createInput);
    return mapToContentBlockDto(created);
  }

  async getById(id: string): Promise<ContentBlockDto> {
    const block = await this.repo.findById(id);
    if (!block) {
      throw new NotFoundError(ResponseMessages.CONTENT_BLOCK.BLOCK_NOT_FOUND);
    }
    return mapToContentBlockDto(block);
  }

  async getByPageSectionId(pageSectionId: string): Promise<ContentBlockDto> {
    const block = await this.repo.findByPageSectionId(pageSectionId);
    if (!block) {
      throw new NotFoundError(ResponseMessages.CONTENT_BLOCK.BLOCK_NOT_FOUND);
    }
    return mapToContentBlockDto(block);
  }

  async update(id: string, data: UpdateContentBlockDto, userId: string): Promise<ContentBlockDto> {
    const existing = await this.repo.findById(id);
    if (!existing) {
      throw new NotFoundError(ResponseMessages.CONTENT_BLOCK.BLOCK_NOT_FOUND);
    }

    const { mediaAssetId, ...blockData } = data;

    const updateInput: Prisma.ContentBlockUpdateInput = {
      ...excludeUndefined(blockData),
      updatedBy: userId,
      ...(mediaAssetId !== undefined && {
        mediaAsset: mediaAssetId ? { connect: { id: mediaAssetId } } : { disconnect: true },
      }),
    } as Prisma.ContentBlockUpdateInput;

    const updated = await this.repo.update(id, updateInput);
    return mapToContentBlockDto(updated);
  }

  async delete(id: string): Promise<void> {
    const existing = await this.repo.findById(id);
    if (!existing) {
      throw new NotFoundError(ResponseMessages.CONTENT_BLOCK.BLOCK_NOT_FOUND);
    }
    await this.repo.delete(id);
  }
}
