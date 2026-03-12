import type { CreateFaqDto, FaqDto, UpdateFaqDto } from "../dto";

export interface IFaqService {
  create(data: CreateFaqDto, userId: string): Promise<FaqDto>;
  getById(id: string): Promise<FaqDto>;
  getByPageSectionId(pageSectionId: string): Promise<FaqDto>;
  update(id: string, data: UpdateFaqDto, userId: string): Promise<FaqDto>;
  delete(id: string): Promise<void>;
}
