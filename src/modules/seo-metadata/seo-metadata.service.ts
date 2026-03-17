import { inject, injectable } from "inversify";
import type { Prisma, PageStatus } from "@prisma/client";
import { ResponseMessages, TYPES } from "../../constants";
import { BadRequestError, ConflictError, NotFoundError } from "../../shared/errors";
import type { ISeoMetadataRepository, ISeoMetadataService } from "./interfaces";
import type { IPageRepository } from "../page/interfaces";
import type { CreateSeoMetadataDto, UpdateSeoMetadataDto, SeoMetadataDto } from "./dto";
import { excludeUndefined } from "../../shared/utils";
import { mapToSeoMetadataDto } from "./mappers/seo-metadata.mapper";

@injectable()
export class SeoMetadataService implements ISeoMetadataService {
  constructor(
    @inject(TYPES.SeoMetadataRepository)
    private readonly seoMetadataRepository: ISeoMetadataRepository,
    @inject(TYPES.PageRepository)
    private readonly pageRepository: IPageRepository,
  ) {}

  async createSeoMetadata(data: CreateSeoMetadataDto, userId: string): Promise<SeoMetadataDto> {
    const page = await this.pageRepository.getPageById(data.pageId);
    if (!page) {
      throw new NotFoundError(ResponseMessages.PAGE.NOT_FOUND);
    }

    const existing = await this.seoMetadataRepository.findByPageId(data.pageId);
    if (existing) {
      throw new ConflictError(ResponseMessages.SEO_METADATA.ALREADY_EXISTS);
    }

    this.ensureSeoConsistencyWithPageStatus(page.status, data.noIndex, data.noFollow);

    const createInput: Prisma.SeoMetadataCreateInput = {
      page: { connect: { id: data.pageId } },
      metaTitle: data.metaTitle ?? null,
      metaDescription: data.metaDescription ?? null,
      metaKeywords: data.metaKeywords ?? null,
      ogTitle: data.ogTitle ?? null,
      ogDescription: data.ogDescription ?? null,
      twitterCard: data.twitterCard ?? null,
      twitterTitle: data.twitterTitle ?? null,
      twitterDescription: data.twitterDescription ?? null,
      canonicalUrl: data.canonicalUrl ?? null,
      noIndex: data.noIndex ?? false,
      noFollow: data.noFollow ?? false,
      createdBy: userId,
      updatedBy: userId,
    };

    if (data.ogMediaAssetId) {
      createInput.ogImage = { connect: { id: data.ogMediaAssetId } };
    }
    if (data.twitterMediaAssetId) {
      createInput.twitterImage = { connect: { id: data.twitterMediaAssetId } };
    }

    const created = await this.seoMetadataRepository.create(createInput);
    return mapToSeoMetadataDto(created);
  }

  async getSeoMetadataById(id: string): Promise<SeoMetadataDto> {
    const metadata = await this.seoMetadataRepository.findById(id);
    if (!metadata) {
      throw new NotFoundError(ResponseMessages.SEO_METADATA.METADATA_NOT_FOUND);
    }
    return mapToSeoMetadataDto(metadata);
  }

  async getSeoMetadataByPageId(pageId: string): Promise<SeoMetadataDto> {
    const page = await this.pageRepository.getPageById(pageId);
    if (!page) {
      throw new NotFoundError(ResponseMessages.PAGE.NOT_FOUND);
    }

    const metadata = await this.seoMetadataRepository.findByPageId(pageId);
    if (!metadata) {
      throw new NotFoundError(ResponseMessages.SEO_METADATA.METADATA_NOT_FOUND);
    }

    return mapToSeoMetadataDto(metadata);
  }

  async updateSeoMetadata(
    id: string,
    data: UpdateSeoMetadataDto,
    userId: string,
  ): Promise<SeoMetadataDto> {
    const existing = await this.seoMetadataRepository.findById(id);
    if (!existing) {
      throw new NotFoundError(ResponseMessages.SEO_METADATA.METADATA_NOT_FOUND);
    }

    const page = await this.pageRepository.getPageById(existing.pageId);
    if (!page) {
      throw new NotFoundError(ResponseMessages.PAGE.NOT_FOUND);
    }

    this.ensureSeoConsistencyWithPageStatus(page.status, data.noIndex, data.noFollow);

    const { ogMediaAssetId, twitterMediaAssetId, ...otherData } = data;

    const updateInput: Prisma.SeoMetadataUpdateInput = {
      ...excludeUndefined({
        metaTitle: otherData.metaTitle,
        metaDescription: otherData.metaDescription,
        metaKeywords: otherData.metaKeywords,
        ogTitle: otherData.ogTitle,
        ogDescription: otherData.ogDescription,
        twitterCard: otherData.twitterCard,
        twitterTitle: otherData.twitterTitle,
        twitterDescription: otherData.twitterDescription,
        canonicalUrl: otherData.canonicalUrl,
        noIndex: otherData.noIndex,
        noFollow: otherData.noFollow,
      }),
      updatedBy: userId,
    } as Prisma.SeoMetadataUpdateInput;

    if (ogMediaAssetId !== undefined) {
      updateInput.ogImage = ogMediaAssetId
        ? { connect: { id: ogMediaAssetId } }
        : { disconnect: true };
    }
    if (twitterMediaAssetId !== undefined) {
      updateInput.twitterImage = twitterMediaAssetId
        ? { connect: { id: twitterMediaAssetId } }
        : { disconnect: true };
    }

    const updated = await this.seoMetadataRepository.update(id, updateInput);
    return mapToSeoMetadataDto(updated);
  }

  async deleteSeoMetadata(id: string): Promise<void> {
    const existing = await this.seoMetadataRepository.findById(id);
    if (!existing) {
      throw new NotFoundError(ResponseMessages.SEO_METADATA.METADATA_NOT_FOUND);
    }
    await this.seoMetadataRepository.delete(id);
  }

  private ensureSeoConsistencyWithPageStatus(
    status: PageStatus,
    noIndex?: boolean,
    noFollow?: boolean,
  ): void {
    if (status === "Published" && (noIndex === true || noFollow === true)) {
      throw new BadRequestError(ResponseMessages.SEO_METADATA.CONFLICT_WITH_PUBLISHED_PAGE);
    }
  }
}
