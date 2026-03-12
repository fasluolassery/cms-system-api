import type { CreateTestimonialsDto, TestimonialsDto, UpdateTestimonialsDto } from "../dto";

export interface ITestimonialsService {
  create(data: CreateTestimonialsDto, userId: string): Promise<TestimonialsDto>;
  getById(id: string): Promise<TestimonialsDto>;
  getByPageSectionId(pageSectionId: string): Promise<TestimonialsDto>;
  update(id: string, data: UpdateTestimonialsDto, userId: string): Promise<TestimonialsDto>;
  delete(id: string): Promise<void>;
}
