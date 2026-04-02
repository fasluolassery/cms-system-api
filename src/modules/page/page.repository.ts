import { inject, injectable } from "inversify";
import { IPageRepository } from "./interfaces";
import { TYPES } from "../../constants";
import { Page, Prisma, PrismaClient } from "@prisma/client";

@injectable()
export class PageRepository implements IPageRepository {
  constructor(@inject(TYPES.PrismaService) private _prisma: PrismaClient) {}

  async createPage(data: Prisma.PageCreateInput): Promise<Page> {
    return await this._prisma.page.create({ data });
  }

  async getPageById(pageId: string): Promise<Page | null> {
    return await this._prisma.page.findUnique({
      where: { id: pageId },
      include: {
        seoMetadata: true,
        pageSections: {
          orderBy: { sortOrder: "asc" },
          include: {
            heroBanner: { include: { desktopImage: true, mobileImage: true } },
            featuredCategories: { include: { items: { include: { mediaAsset: true } } } },
            promoBanner: { include: { mediaAsset: true } },
            testimonials: { include: { items: { include: { mediaAsset: true } } } },
            contentBlock: { include: { mediaAsset: true } },
            ctaSection: { include: { mediaAsset: true } },
            faq: { include: { items: true } },
          },
        },
        menuItems: true,
      },
    });
  }

  async getPageBySlug(slug: string): Promise<Page | null> {
    return await this._prisma.page.findUnique({
      where: { slug },
      include: {
        seoMetadata: true,
        pageSections: {
          orderBy: { sortOrder: "asc" },
          include: {
            heroBanner: { include: { desktopImage: true, mobileImage: true } },
            featuredCategories: { include: { items: { include: { mediaAsset: true } } } },
            promoBanner: { include: { mediaAsset: true } },
            testimonials: { include: { items: { include: { mediaAsset: true } } } },
            contentBlock: { include: { mediaAsset: true } },
            ctaSection: { include: { mediaAsset: true } },
            faq: { include: { items: true } },
          },
        },
        menuItems: true,
      },
    });
  }

  async getAllPages(filter?: Prisma.PageWhereInput): Promise<Page[]> {
    return await this._prisma.page.findMany({
      where: filter || {},
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        slug: true,
        title: true,
        description: true,
        status: true,
        template: true,
        isHomepage: true,
        publishedAt: true,
        scheduledPublishAt: true,
        createdBy: true,
        updatedBy: true,
        createdAt: true,
        updatedAt: true,
      },
    });
  }

  async updatePage(pageId: string, updateData: Prisma.PageUpdateInput): Promise<Page> {
    return await this._prisma.page.update({ where: { id: pageId }, data: updateData });
  }

  async deletePage(pageId: string): Promise<void> {
    await this._prisma.page.delete({ where: { id: pageId } });
  }
}
