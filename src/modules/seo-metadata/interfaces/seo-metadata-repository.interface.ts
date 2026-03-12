import type { Prisma, SeoMetadata } from "@prisma/client";

export interface ISeoMetadataRepository {
  create(data: Prisma.SeoMetadataCreateInput): Promise<SeoMetadata>;
  findById(id: string): Promise<SeoMetadata | null>;
  findByPageId(pageId: string): Promise<SeoMetadata | null>;
  update(id: string, data: Prisma.SeoMetadataUpdateInput): Promise<SeoMetadata>;
  delete(id: string): Promise<void>;
}

