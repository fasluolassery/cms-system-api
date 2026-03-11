import type {
  CreateFeaturedCategoriesDto,
  FeaturedCategoriesDto,
  UpdateFeaturedCategoriesDto,
} from "../dto";

export interface IFeaturedCategoriesService {
  create(data: CreateFeaturedCategoriesDto, userId: string): Promise<FeaturedCategoriesDto>;
  getById(id: string): Promise<FeaturedCategoriesDto>;
  getByPageSectionId(pageSectionId: string): Promise<FeaturedCategoriesDto>;
  update(
    id: string,
    data: UpdateFeaturedCategoriesDto,
    userId: string,
  ): Promise<FeaturedCategoriesDto>;
  delete(id: string): Promise<void>;
}
