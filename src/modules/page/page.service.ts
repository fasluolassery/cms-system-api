import { inject, injectable } from "inversify";
import { ResponseMessages, TYPES } from "../../constants";
import { IPageRepository, IPageService } from "./interfaces";
import { PageStatus, Prisma } from "@prisma/client";
import {
  CreatePageDto,
  UpdatePageDto,
  PageResponseDto,
  PageListResponseDto,
  PaginatedPageResponse,
} from "./dto";
import { BadRequestError, ConflictError, NotFoundError } from "../../shared/errors";
import { PageMapper } from "./mappers/page.mapper";

import { prisma } from "../../config/prisma.config";

@injectable()
export class PageService implements IPageService {
  constructor(@inject(TYPES.PageRepository) private pageRepository: IPageRepository) {}

  async createPage(data: CreatePageDto, createdBy: string): Promise<PageResponseDto> {
    const existingSlug = await this.pageRepository.getPageBySlug(data.slug);
    if (existingSlug) throw new ConflictError(ResponseMessages.PAGE.SLUG_ALREADY_EXISTS);

    return await prisma.$transaction(async (tx) => {
      // If setting as homepage, unset any existing homepage
      if (data.isHomepage) {
        await tx.page.updateMany({
          where: { isHomepage: true },
          data: { isHomepage: false },
        });
      }

      let publishedAt: Date | null = null;
      if (data.status === PageStatus.Published) {
        publishedAt = new Date();
      }

      const createData: Prisma.PageCreateInput = {
        slug: data.slug,
        title: data.title,
        status: data.status || PageStatus.Draft,
        isHomepage: data.isHomepage || false,
        createdBy,
        updatedBy: createdBy,
        publishedAt,
      };

      if (data.seoMetadata) {
        const { ogMediaAssetId, twitterMediaAssetId, ...seoData } = data.seoMetadata;
        const seoCreate: Prisma.SeoMetadataCreateWithoutPageInput = {
          metaTitle: seoData.metaTitle ?? null,
          metaDescription: seoData.metaDescription ?? null,
          metaKeywords: seoData.metaKeywords ?? null,
          ogTitle: seoData.ogTitle ?? null,
          ogDescription: seoData.ogDescription ?? null,
          twitterCard: seoData.twitterCard ?? null,
          twitterTitle: seoData.twitterTitle ?? null,
          twitterDescription: seoData.twitterDescription ?? null,
          canonicalUrl: seoData.canonicalUrl ?? null,
          noIndex: seoData.noIndex ?? false,
          noFollow: seoData.noFollow ?? false,
          createdBy,
          ogImage: ogMediaAssetId ? { connect: { id: ogMediaAssetId } } : {},
          twitterImage: twitterMediaAssetId ? { connect: { id: twitterMediaAssetId } } : {},
        };

        createData.seoMetadata = {
          create: seoCreate,
        };
      }

      const page = await tx.page.create({
        data: createData,
        include: {
          seoMetadata: true,
          pageSections: true,
          menuItems: true,
        },
      });

      return PageMapper.toResponse(page);
    });
  }

  async getAllPages(
    options: {
      page?: number;
      limit?: number;
      status?: PageStatus;
      isHomepage?: boolean;
      search?: string;
    } = {},
  ): Promise<PaginatedPageResponse> {
    const { page = 1, limit = 10, status, isHomepage, search } = options;
    const skip = (page - 1) * limit;

    const where: Prisma.PageWhereInput = {};
    if (status) where.status = status;
    if (isHomepage !== undefined) where.isHomepage = isHomepage;
    if (search) {
      where.OR = [
        { title: { contains: search, mode: "insensitive" } },
        { slug: { contains: search, mode: "insensitive" } },
      ];
    }

    const [pages, total] = await Promise.all([
      this.pageRepository.getAllPages(where, skip, limit),
      this.pageRepository.count(where),
    ]);

    return {
      data: pages.map((page) => PageMapper.toListResponse(page)),
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async searchPages(query: string, limit = 10): Promise<PageListResponseDto[]> {
    const where: Prisma.PageWhereInput = query
      ? {
          OR: [
            { title: { contains: query, mode: "insensitive" as Prisma.QueryMode } },
            { slug: { contains: query, mode: "insensitive" as Prisma.QueryMode } },
          ],
        }
      : {};

    const pages = await this.pageRepository.getAllPages(where, 0, limit);
    return pages.map((page) => PageMapper.toListResponse(page));
  }

  async getPageById(pageId: string): Promise<PageResponseDto> {
    const page = await this.pageRepository.getPageById(pageId);
    if (!page) {
      throw new NotFoundError(ResponseMessages.PAGE.NOT_FOUND);
    }
    return PageMapper.toResponse(page);
  }

  async getPageBySlug(slug: string): Promise<PageResponseDto> {
    const page = await this.pageRepository.getPageBySlug(slug);
    if (!page) {
      throw new NotFoundError(ResponseMessages.PAGE.NOT_FOUND);
    }
    return PageMapper.toResponse(page);
  }

  async updatePage(
    pageId: string,
    updateData: UpdatePageDto,
    updatedBy: string,
  ): Promise<PageResponseDto> {
    const existingPage = await this.pageRepository.getPageById(pageId);
    if (!existingPage) {
      throw new NotFoundError(ResponseMessages.PAGE.NOT_FOUND);
    }

    // Prevent slug collisions early (avoid leaking DB error details)
    if (updateData.slug && updateData.slug !== existingPage.slug) {
      const slugOwner = await this.pageRepository.getPageBySlug(updateData.slug);
      if (slugOwner && slugOwner.id !== pageId) {
        throw new ConflictError(ResponseMessages.PAGE.SLUG_ALREADY_EXISTS);
      }
    }

    // Homepage uniqueness: if enabling, unset any existing homepage
    return await prisma.$transaction(async (tx) => {
      if (updateData.isHomepage === true && existingPage.isHomepage !== true) {
        await tx.page.updateMany({
          where: { isHomepage: true, id: { not: pageId } },
          data: { isHomepage: false },
        });
      }

      const dataToUpdate: Prisma.PageUpdateInput = {};
      if (updateData.slug !== undefined) dataToUpdate.slug = updateData.slug;
      if (updateData.title !== undefined) dataToUpdate.title = updateData.title;
      if (updateData.status !== undefined) dataToUpdate.status = updateData.status;
      if (updateData.isHomepage !== undefined) dataToUpdate.isHomepage = updateData.isHomepage;
      dataToUpdate.updatedBy = updatedBy;

      if (updateData.seoMetadata !== undefined) {
        const { ogMediaAssetId, twitterMediaAssetId, ...seoData } = updateData.seoMetadata;

        const seoCreate: Prisma.SeoMetadataCreateWithoutPageInput = {
          metaTitle: seoData.metaTitle ?? null,
          metaDescription: seoData.metaDescription ?? null,
          metaKeywords: seoData.metaKeywords ?? null,
          ogTitle: seoData.ogTitle ?? null,
          ogDescription: seoData.ogDescription ?? null,
          twitterCard: seoData.twitterCard ?? null,
          twitterTitle: seoData.twitterTitle ?? null,
          twitterDescription: seoData.twitterDescription ?? null,
          canonicalUrl: seoData.canonicalUrl ?? null,
          noIndex: seoData.noIndex ?? false,
          noFollow: seoData.noFollow ?? false,
          createdBy: updatedBy,
          ogImage: ogMediaAssetId ? { connect: { id: ogMediaAssetId } } : {},
          twitterImage: twitterMediaAssetId ? { connect: { id: twitterMediaAssetId } } : {},
        };

        const seoUpdate: Prisma.SeoMetadataUpdateWithoutPageInput = {
          updatedBy,
          ogImage: ogMediaAssetId ? { connect: { id: ogMediaAssetId } } : {},
          twitterImage: twitterMediaAssetId ? { connect: { id: twitterMediaAssetId } } : {},
        };

        if (seoData.metaTitle !== undefined) seoUpdate.metaTitle = seoData.metaTitle ?? null;
        if (seoData.metaDescription !== undefined)
          seoUpdate.metaDescription = seoData.metaDescription ?? null;
        if (seoData.metaKeywords !== undefined)
          seoUpdate.metaKeywords = seoData.metaKeywords ?? null;
        if (seoData.ogTitle !== undefined) seoUpdate.ogTitle = seoData.ogTitle ?? null;
        if (seoData.ogDescription !== undefined)
          seoUpdate.ogDescription = seoData.ogDescription ?? null;
        if (seoData.twitterCard !== undefined) seoUpdate.twitterCard = seoData.twitterCard ?? null;
        if (seoData.twitterTitle !== undefined)
          seoUpdate.twitterTitle = seoData.twitterTitle ?? null;
        if (seoData.twitterDescription !== undefined)
          seoUpdate.twitterDescription = seoData.twitterDescription ?? null;
        if (seoData.canonicalUrl !== undefined)
          seoUpdate.canonicalUrl = seoData.canonicalUrl ?? null;
        if (seoData.noIndex !== undefined) seoUpdate.noIndex = seoData.noIndex;
        if (seoData.noFollow !== undefined) seoUpdate.noFollow = seoData.noFollow;

        dataToUpdate.seoMetadata = {
          upsert: {
            create: seoCreate,
            update: seoUpdate,
          },
        };
      }

      // Publish transition: set publishedAt once when transitioning to Published
      if (
        updateData.status === PageStatus.Published &&
        existingPage.status !== PageStatus.Published
      ) {
        dataToUpdate.publishedAt = new Date();
      }

      const updatedPage = await tx.page.update({
        where: { id: pageId },
        data: dataToUpdate,
        include: {
          seoMetadata: true,
          pageSections: true,
          menuItems: true,
        },
      });

      return PageMapper.toResponse(updatedPage);
    });
  }

  async deletePage(pageId: string): Promise<void> {
    const existingPage = await this.pageRepository.getPageById(pageId);
    if (!existingPage) {
      throw new NotFoundError(ResponseMessages.PAGE.NOT_FOUND);
    }

    // Enterprise logic: Prevent deletion of published pages. They must be archived or drafted first.
    if (existingPage.status === PageStatus.Published) {
      throw new BadRequestError(ResponseMessages.PAGE.CANNOT_DELETE_PUBLISHED);
    }

    // Homepage protection: Prevent deletion of the homepage.
    if (existingPage.isHomepage) {
      throw new BadRequestError(ResponseMessages.PAGE.CANNOT_DELETE_HOMEPAGE);
    }

    await this.pageRepository.deletePage(pageId);
  }
}
