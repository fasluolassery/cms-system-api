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
    return await this._prisma.page.findUnique({ where: { id: pageId } });
  }

  async getPageBySlug(slug: string): Promise<Page | null> {
    return await this._prisma.page.findUnique({ where: { slug } });
  }

  async getAllPages(filter?: Prisma.PageWhereInput): Promise<Page[]> {
    return await this._prisma.page.findMany({ where: filter || {} });
  }

  async updatePage(pageId: string, updateData: Prisma.PageUpdateInput): Promise<Page> {
    return await this._prisma.page.update({ where: { id: pageId }, data: updateData });
  }

  async deletePage(pageId: string): Promise<void> {
    await this._prisma.page.delete({ where: { id: pageId } });
  }
}
