import type { Page } from "@prisma/client";
import type { CreatePageDto } from "../dto/create-page.dto";
import type { UpdatePageDto } from "../dto/update-page.dto";

export interface IpageService {
  createPage(data: CreatePageDto, createdBy: string): Promise<Page>;
  getPageById(pageId: string): Promise<Page>;
  getPageBySlug(slug: string): Promise<Page>;
  getAllPages(): Promise<Page[]>;
  searchPages(query: string, limit?: number): Promise<Page[]>;
  updatePage(pageId: string, updateData: UpdatePageDto, updatedBy: string): Promise<Page>;
  deletePage(pageId: string): Promise<void>;
}
