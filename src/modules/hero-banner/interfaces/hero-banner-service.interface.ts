import type { CreateHeroBannerDto, HeroBannerDto, UpdateHeroBannerDto } from "../dto";

export interface IHeroBannerService {
  createHeroBanner(data: CreateHeroBannerDto, userId: string): Promise<HeroBannerDto>;
  getHeroBannerById(id: string): Promise<HeroBannerDto>;
  getHeroBannerByPageSectionId(pageSectionId: string): Promise<HeroBannerDto>;
  updateHeroBanner(id: string, data: UpdateHeroBannerDto, userId: string): Promise<HeroBannerDto>;
  deleteHeroBanner(id: string): Promise<void>;
}
