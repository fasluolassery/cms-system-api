import type { Page, Prisma } from "@prisma/client";

export interface IPageRepository {
  createPage(data: Prisma.PageCreateInput): Promise<Page>;
  getPageById(pageId: string): Promise<Page | null>;
  getPageBySlug(slug: string): Promise<Page | null>;
  getAllPages(filter?: Prisma.PageWhereInput, skip?: number, take?: number): Promise<Page[]>;
  updatePage(pageId: string, updateData: Prisma.PageUpdateInput): Promise<Page>;
  updateMany(
    filter: Prisma.PageWhereInput,
    data: Prisma.PageUpdateManyMutationInput,
  ): Promise<number>;
  deletePage(pageId: string): Promise<void>;
  count(filter?: Prisma.PageWhereInput): Promise<number>;
}
