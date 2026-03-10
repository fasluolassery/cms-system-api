import { inject, injectable } from "inversify";
import type { PageSection } from "@prisma/client";
import { Prisma } from "@prisma/client";
import { TYPES, ResponseMessages } from "../../constants";
import { BadRequestError, NotFoundError } from "../../shared/errors";
import type { IPageSectionRepository } from "./interfaces";
import type { IPageRepository } from "../page/interfaces";
import type { CreatePageSectionDto } from "./dto/create-page-section.dto";
import type { UpdatePageSectionDto } from "./dto/update-page-section.dto";
import type { IPageSectionService } from "./interfaces/page-section-service.interface";

@injectable()
export class PageSectionService implements IPageSectionService {
  constructor(
    @inject(TYPES.PageSectionRepository)
    private readonly sectionRepository: IPageSectionRepository,
    @inject(TYPES.PageRepository)
    private readonly pageRepository: IPageRepository,
  ) {}

  async createSection(
    pageId: string,
    data: CreatePageSectionDto,
    createdBy: string,
  ): Promise<PageSection> {
    const page = await this.pageRepository.getPageById(pageId);
    if (!page) {
      throw new NotFoundError(ResponseMessages.PAGE.NOT_FOUND);
    }

    // Ensure sortOrder is unique within the page
    const existingSections = await this.sectionRepository.findByPageId(pageId);
    if (existingSections.some((s) => s.sortOrder === data.sortOrder)) {
      throw new BadRequestError(ResponseMessages.PAGE_SECTION.INVALID_SECTION_ORDER);
    }

    const createData: Prisma.PageSectionCreateInput = {
      page: { connect: { id: pageId } },
      type: data.type,
      sortOrder: data.sortOrder,
      isActive: data.isActive ?? true,
      data: (data.data as Prisma.InputJsonValue) ?? {},
      createdBy,
      updatedBy: createdBy,
    };

    return this.sectionRepository.create(createData);
  }

  async getSectionsByPage(pageId: string): Promise<PageSection[]> {
    const page = await this.pageRepository.getPageById(pageId);
    if (!page) {
      throw new NotFoundError(ResponseMessages.PAGE.NOT_FOUND);
    }
    return this.sectionRepository.findByPageId(pageId);
  }

  async getSectionById(sectionId: string): Promise<PageSection> {
    const section = await this.sectionRepository.findById(sectionId);
    if (!section) {
      throw new NotFoundError(ResponseMessages.PAGE_SECTION.SECTION_NOT_FOUND);
    }
    return section;
  }

  async updateSection(
    sectionId: string,
    data: UpdatePageSectionDto,
    updatedBy: string,
  ): Promise<PageSection> {
    const existing = await this.sectionRepository.findById(sectionId);
    if (!existing) {
      throw new NotFoundError(ResponseMessages.PAGE_SECTION.SECTION_NOT_FOUND);
    }

    const updateData: Prisma.PageSectionUpdateInput = {};

    if (data.sortOrder !== undefined) {
      const siblings = await this.sectionRepository.findByPageId(existing.pageId);
      if (siblings.some((s) => s.id !== sectionId && s.sortOrder === data.sortOrder)) {
        throw new BadRequestError(ResponseMessages.PAGE_SECTION.INVALID_SECTION_ORDER);
      }
      updateData.sortOrder = data.sortOrder;
    }

    if (data.type !== undefined) updateData.type = data.type;
    if (data.isActive !== undefined) updateData.isActive = data.isActive;
    if (data.data !== undefined) updateData.data = data.data as Prisma.InputJsonValue;
    updateData.updatedBy = updatedBy;

    return this.sectionRepository.update(sectionId, updateData);
  }

  async deleteSection(sectionId: string): Promise<void> {
    const existing = await this.sectionRepository.findById(sectionId);
    if (!existing) {
      throw new NotFoundError(ResponseMessages.PAGE_SECTION.SECTION_NOT_FOUND);
    }
    await this.sectionRepository.delete(sectionId);
  }
}
