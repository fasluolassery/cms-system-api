import { inject, injectable } from "inversify";
import { ResponseMessages, TYPES } from "../../constants";
import { IPageRepository, IpageService } from "./interfaces";
import { Page, PageStatus, Prisma } from "@prisma/client";
import { CreatePageDto } from "./dto/create-page.dto";
import { BadRequestError, ConflictError, NotFoundError } from "../../shared/errors";
import { UpdatePageDto } from "./dto/update-page.dto";

@injectable()
export class PageService implements IpageService {
  constructor(@inject(TYPES.PageRepository) private pageRepository: IPageRepository) {}

  async createPage(data: CreatePageDto, createdBy: string): Promise<Page> {
    const existingSlug = await this.pageRepository.getPageBySlug(data.slug);
    if (existingSlug) throw new ConflictError(ResponseMessages.PAGE.SLUG_ALREADY_EXISTS);

    if (data.isHomepage) {
      const existingHomepage = await this.pageRepository.getAllPages({ isHomepage: true });
      if (existingHomepage.length > 0) {
        throw new ConflictError(ResponseMessages.PAGE.ONLY_ONE_HOMEPAGE_ALLOWED);
      }
    }

    let publishedAt: Date | null = null;
    if (data.status === PageStatus.Published) {
      publishedAt = new Date();
    }

    const pageData: Prisma.PageCreateInput = {
      slug: data.slug,
      title: data.title,
      description: data.description || null,
      status: data.status || PageStatus.Draft,
      template: data.template || "default",
      isHomepage: data.isHomepage || false,
      scheduledPublishAt: data.scheduledPublishAt || null,
      createdBy,
      updatedBy: createdBy,
      publishedAt,
    };

    return await this.pageRepository.createPage(pageData);
  }

  async getAllPages(): Promise<Page[]> {
    return await this.pageRepository.getAllPages();
  }

  async searchPages(query: string, limit = 10): Promise<Page[]> {
    const where: Prisma.PageWhereInput = query
      ? {
          OR: [
            { title: { contains: query, mode: "insensitive" as Prisma.QueryMode } },
            { slug: { contains: query, mode: "insensitive" as Prisma.QueryMode } },
          ],
        }
      : {};

    const pages = await this.pageRepository.getAllPages(where);
    return pages.slice(0, limit);
  }

  async getPageById(pageId: string): Promise<Page> {
    const page = await this.pageRepository.getPageById(pageId);
    if (!page) {
      throw new NotFoundError(ResponseMessages.PAGE.NOT_FOUND);
    }
    return page;
  }

  async getPageBySlug(slug: string): Promise<Page> {
    const page = await this.pageRepository.getPageBySlug(slug);
    if (!page) {
      throw new NotFoundError(ResponseMessages.PAGE.NOT_FOUND);
    }
    return page;
  }

  async updatePage(pageId: string, updateData: UpdatePageDto, updatedBy: string): Promise<Page> {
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

    // Homepage uniqueness: if enabling, ensure no other homepage exists
    if (updateData.isHomepage === true && existingPage.isHomepage !== true) {
      const existingHomepage = await this.pageRepository.getAllPages({ isHomepage: true });
      const otherHomepage = existingHomepage.find((p) => p.id !== pageId);
      if (otherHomepage) {
        throw new ConflictError(ResponseMessages.PAGE.ONLY_ONE_HOMEPAGE_ALLOWED);
      }
    }

    // Scheduling rules (basic hardening)
    if (updateData.scheduledPublishAt) {
      const now = new Date();
      if (updateData.scheduledPublishAt.getTime() <= now.getTime()) {
        throw new BadRequestError(ResponseMessages.PAGE.SCHEDULE_DATE_MUST_BE_FUTURE);
      }
      if (updateData.status === PageStatus.Published) {
        throw new BadRequestError(ResponseMessages.PAGE.SCHEDULE_NOT_ALLOWED_FOR_PUBLISHED);
      }
    }

    const dataToUpdate: Prisma.PageUpdateInput = {};
    if (updateData.slug !== undefined) dataToUpdate.slug = updateData.slug;
    if (updateData.title !== undefined) dataToUpdate.title = updateData.title;
    if (updateData.description !== undefined) dataToUpdate.description = updateData.description;
    if (updateData.status !== undefined) dataToUpdate.status = updateData.status;
    if (updateData.template !== undefined) dataToUpdate.template = updateData.template;
    if (updateData.isHomepage !== undefined) dataToUpdate.isHomepage = updateData.isHomepage;
    if (updateData.scheduledPublishAt !== undefined)
      dataToUpdate.scheduledPublishAt = updateData.scheduledPublishAt;
    dataToUpdate.updatedBy = updatedBy;

    // Publish transition: set publishedAt once when transitioning to Published
    if (
      updateData.status === PageStatus.Published &&
      existingPage.status !== PageStatus.Published
    ) {
      dataToUpdate.publishedAt = new Date();
      dataToUpdate.scheduledPublishAt = null;
    }

    return await this.pageRepository.updatePage(pageId, dataToUpdate);
  }

  async deletePage(pageId: string): Promise<void> {
    const existingPage = await this.pageRepository.getPageById(pageId);
    if (!existingPage) {
      throw new NotFoundError(ResponseMessages.PAGE.NOT_FOUND);
    }
    await this.pageRepository.deletePage(pageId);
  }
}
