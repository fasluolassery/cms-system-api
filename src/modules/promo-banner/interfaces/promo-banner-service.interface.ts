import type { CreatePromoBannerDto, PromoBannerDto, UpdatePromoBannerDto } from "../dto";

export interface IPromoBannerService {
  create(data: CreatePromoBannerDto, userId: string): Promise<PromoBannerDto>;
  getById(id: string): Promise<PromoBannerDto>;
  getByPageSectionId(pageSectionId: string): Promise<PromoBannerDto>;
  update(id: string, data: UpdatePromoBannerDto, userId: string): Promise<PromoBannerDto>;
  delete(id: string): Promise<void>;
}
