import type { CreateCtaSectionDto, CtaSectionDto, UpdateCtaSectionDto } from "../dto";

export interface ICtaSectionService {
  create(data: CreateCtaSectionDto, userId: string): Promise<CtaSectionDto>;
  getById(id: string): Promise<CtaSectionDto>;
  getByPageSectionId(pageSectionId: string): Promise<CtaSectionDto>;
  update(id: string, data: UpdateCtaSectionDto, userId: string): Promise<CtaSectionDto>;
  delete(id: string): Promise<void>;
}
