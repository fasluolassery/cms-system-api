import type { Page, Prisma } from "@prisma/client";

export interface IPageRepository {
  createPage(data: Prisma.PageCreateInput): Promise<Page>;
  getPageById(pageId: string): Promise<Page | null>;
  getPageBySlug(slug: string): Promise<Page | null>;
  getAllPages(filter?: Prisma.PageWhereInput): Promise<Page[]>;
  updatePage(pageId: string, updateData: Prisma.PageUpdateInput): Promise<Page>;
  deletePage(pageId: string): Promise<void>;
}
