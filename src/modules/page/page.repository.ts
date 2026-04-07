import { inject, injectable } from "inversify";
import { IPageRepository } from "./interfaces";
import { TYPES } from "../../constants";
import { Page, Prisma, PrismaClient } from "@prisma/client";

@injectable()
export class PageRepository implements IPageRepository {
  constructor(@inject(TYPES.PrismaService) private _prisma: PrismaClient) {}

  private readonly _pageInclude = {
    seoMetadata: true,
    pageSections: {
      orderBy: { sortOrder: "asc" as Prisma.SortOrder },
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
  };

  async createPage(data: Prisma.PageCreateInput): Promise<Page> {
    return await this._prisma.page.create({ data, include: this._pageInclude });
  }

  async getPageById(pageId: string): Promise<Page | null> {
    return await this._prisma.page.findUnique({
      where: { id: pageId },
      include: this._pageInclude,
    });
  }

  async getPageBySlug(slug: string): Promise<Page | null> {
    return await this._prisma.page.findUnique({
      where: { slug },
      include: this._pageInclude,
    });
  }

  async getAllPages(filter?: Prisma.PageWhereInput, skip?: number, take?: number): Promise<Page[]> {
    const options: Prisma.PageFindManyArgs = {
      where: filter || {},
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        slug: true,
        title: true,
        status: true,
        isHomepage: true,
        publishedAt: true,
        createdBy: true,
        updatedBy: true,
        createdAt: true,
        updatedAt: true,
      },
    };

    if (skip !== undefined) options.skip = skip;
    if (take !== undefined) options.take = take;

    return await this._prisma.page.findMany(options);
  }

  async count(filter?: Prisma.PageWhereInput): Promise<number> {
    return await this._prisma.page.count({ where: filter || {} });
  }

  async updatePage(pageId: string, updateData: Prisma.PageUpdateInput): Promise<Page> {
    return await this._prisma.page.update({
      where: { id: pageId },
      data: updateData,
      include: this._pageInclude,
    });
  }

  async updateMany(
    filter: Prisma.PageWhereInput,
    data: Prisma.PageUpdateManyMutationInput,
  ): Promise<number> {
    const result = await this._prisma.page.updateMany({ where: filter, data });
    return result.count;
  }

  async deletePage(pageId: string): Promise<void> {
    await this._prisma.page.delete({ where: { id: pageId } });
  }
}
