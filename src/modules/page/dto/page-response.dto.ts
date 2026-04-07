import type { PageStatus } from "@prisma/client";

export interface PageResponseDto {
  id: string;
  slug: string;
  title: string;
  status: PageStatus;
  isHomepage: boolean;
  publishedAt: Date | null;
  createdBy: string;
  updatedBy: string | null;
  createdAt: Date;
  updatedAt: Date;
  // Included relations (if any)
  seoMetadata?: Record<string, unknown> | null;
  pageSections?: Record<string, unknown>[] | null;
}

export interface PageListResponseDto {
  id: string;
  slug: string;
  title: string;
  status: PageStatus;
  isHomepage: boolean;
  publishedAt: Date | null;
  createdBy: string;
  updatedBy: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface PaginatedPageResponse {
  data: PageListResponseDto[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}
