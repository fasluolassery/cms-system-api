import type { SeoMetadataDto } from "../dto";
import type { CreateSeoMetadataDto, UpdateSeoMetadataDto } from "../dto";

export interface ISeoMetadataService {
  createSeoMetadata(data: CreateSeoMetadataDto, userId: string): Promise<SeoMetadataDto>;
  getSeoMetadataById(id: string): Promise<SeoMetadataDto>;
  getSeoMetadataByPageId(pageId: string): Promise<SeoMetadataDto>;
  updateSeoMetadata(
    id: string,
    data: UpdateSeoMetadataDto,
    userId: string,
  ): Promise<SeoMetadataDto>;
  deleteSeoMetadata(id: string): Promise<void>;
}
