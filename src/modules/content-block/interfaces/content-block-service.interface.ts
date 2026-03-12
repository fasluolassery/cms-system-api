import type { CreateContentBlockDto, ContentBlockDto, UpdateContentBlockDto } from "../dto";

export interface IContentBlockService {
  create(data: CreateContentBlockDto, userId: string): Promise<ContentBlockDto>;
  getById(id: string): Promise<ContentBlockDto>;
  getByPageSectionId(pageSectionId: string): Promise<ContentBlockDto>;
  update(id: string, data: UpdateContentBlockDto, userId: string): Promise<ContentBlockDto>;
  delete(id: string): Promise<void>;
}
