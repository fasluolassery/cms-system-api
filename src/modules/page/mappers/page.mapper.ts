import type { Page } from "@prisma/client";
import type { PageResponseDto, PageListResponseDto } from "../dto/page-response.dto";

export class PageMapper {
  static toResponse(
    page: Page & {
      seoMetadata?: Record<string, unknown> | null;
      pageSections?: Record<string, unknown>[] | null;
    },
  ): PageResponseDto {
    const response: PageResponseDto = {
      id: page.id,
      slug: page.slug,
      title: page.title,
      status: page.status,
      isHomepage: page.isHomepage,
      publishedAt: page.publishedAt,
      createdBy: page.createdBy,
      updatedBy: page.updatedBy,
      createdAt: page.createdAt,
      updatedAt: page.updatedAt,
    };

    if (page.seoMetadata !== undefined) response.seoMetadata = page.seoMetadata;
    if (page.pageSections !== undefined) response.pageSections = page.pageSections ?? [];

    return response;
  }

  static toListResponse(page: Page): PageListResponseDto {
    return {
      id: page.id,
      slug: page.slug,
      title: page.title,
      status: page.status,
      isHomepage: page.isHomepage,
      publishedAt: page.publishedAt,
      createdBy: page.createdBy,
      updatedBy: page.updatedBy,
      createdAt: page.createdAt,
      updatedAt: page.updatedAt,
    };
  }

  static toListResponseMany(pages: Page[]): PageListResponseDto[] {
    return pages.map((page) => PageMapper.toListResponse(page));
  }
}
