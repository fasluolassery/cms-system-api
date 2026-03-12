import type { ContentBlock, Prisma } from "@prisma/client";

export interface IContentBlockRepository {
  create(data: Prisma.ContentBlockCreateInput): Promise<ContentBlock>;
  findById(id: string): Promise<ContentBlock | null>;
  findByPageSectionId(pageSectionId: string): Promise<ContentBlock | null>;
  update(id: string, data: Prisma.ContentBlockUpdateInput): Promise<ContentBlock>;
  delete(id: string): Promise<void>;
}
