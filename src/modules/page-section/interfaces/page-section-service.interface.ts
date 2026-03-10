import type { PageSection } from "@prisma/client";
import type { CreatePageSectionDto } from "../dto/create-page-section.dto";
import type { UpdatePageSectionDto } from "../dto/update-page-section.dto";

export interface IPageSectionService {
  createSection(
    pageId: string,
    data: CreatePageSectionDto,
    createdBy: string,
  ): Promise<PageSection>;
  getSectionsByPage(pageId: string): Promise<PageSection[]>;
  getSectionById(sectionId: string): Promise<PageSection>;
  updateSection(
    sectionId: string,
    data: UpdatePageSectionDto,
    updatedBy: string,
  ): Promise<PageSection>;
  deleteSection(sectionId: string): Promise<void>;
}
