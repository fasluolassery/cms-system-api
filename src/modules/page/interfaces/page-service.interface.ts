import type { PageStatus } from "@prisma/client";
import type { CreatePageDto } from "../dto/create-page.dto";
import type { UpdatePageDto } from "../dto/update-page.dto";
import type {
  PageResponseDto,
  PageListResponseDto,
  PaginatedPageResponse,
} from "../dto/page-response.dto";

export interface IPageService {
  createPage(data: CreatePageDto, createdBy: string): Promise<PageResponseDto>;
  getPageById(pageId: string): Promise<PageResponseDto>;
  getPageBySlug(slug: string): Promise<PageResponseDto>;
  getAllPages(options?: {
    page?: number;
    limit?: number;
    status?: PageStatus;
    isHomepage?: boolean;
    search?: string;
  }): Promise<PaginatedPageResponse>;
  searchPages(query: string, limit?: number): Promise<PageListResponseDto[]>;
  updatePage(
    pageId: string,
    updateData: UpdatePageDto,
    updatedBy: string,
  ): Promise<PageResponseDto>;
  deletePage(pageId: string): Promise<void>;
}
