import type { PageSection, Prisma } from "@prisma/client";

export interface IPageSectionRepository {
  create(data: Prisma.PageSectionCreateInput): Promise<PageSection>;
  findById(sectionId: string): Promise<PageSection | null>;
  findByPageId(pageId: string): Promise<PageSection[]>;
  update(sectionId: string, data: Prisma.PageSectionUpdateInput): Promise<PageSection>;
  delete(sectionId: string): Promise<void>;
}
