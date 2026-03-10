import { inject, injectable } from "inversify";
import type { Response } from "express";
import { TYPES, ResponseMessages, StatusCodes } from "../../constants";
import type { AuthRequest } from "../../shared/interfaces/auth-request.interface";
import { sendSuccess } from "../../shared/utils";
import type { IPageSectionService } from "./interfaces/page-section-service.interface";
import type { IPageSectionController } from "./interfaces/page-section-controller.interface";
import type { CreatePageSectionDto } from "./dto/create-page-section.dto";
import type { UpdatePageSectionDto } from "./dto/update-page-section.dto";

@injectable()
export class PageSectionController implements IPageSectionController {
  constructor(
    @inject(TYPES.PageSectionService)
    private readonly sectionService: IPageSectionService,
  ) {}

  async createSection(req: AuthRequest, res: Response): Promise<void> {
    const pageId = req.params.pageId as string;
    const result = await this.sectionService.createSection(
      pageId,
      req.body as CreatePageSectionDto,
      req.user!.id,
    );

    sendSuccess(
      res,
      ResponseMessages.PAGE_SECTION.SECTION_CREATED_SUCCESS,
      result,
      StatusCodes.CREATED,
    );
  }

  async getSectionsByPage(req: AuthRequest, res: Response): Promise<void> {
    const pageId = req.params.pageId as string;
    const result = await this.sectionService.getSectionsByPage(pageId);

    sendSuccess(
      res,
      ResponseMessages.PAGE_SECTION.SECTIONS_FETCHED_SUCCESS,
      result,
      StatusCodes.OK,
    );
  }

  async getSectionById(req: AuthRequest, res: Response): Promise<void> {
    const sectionId = req.params.sectionId as string;
    const result = await this.sectionService.getSectionById(sectionId);
    sendSuccess(res, ResponseMessages.PAGE_SECTION.SECTION_FETCHED_SUCCESS, result, StatusCodes.OK);
  }

  async updateSection(req: AuthRequest, res: Response): Promise<void> {
    const sectionId = req.params.sectionId as string;
    const result = await this.sectionService.updateSection(
      sectionId,
      req.body as UpdatePageSectionDto,
      req.user!.id,
    );
    sendSuccess(res, ResponseMessages.PAGE_SECTION.SECTION_UPDATED_SUCCESS, result, StatusCodes.OK);
  }

  async deleteSection(req: AuthRequest, res: Response): Promise<void> {
    const sectionId = req.params.sectionId as string;
    await this.sectionService.deleteSection(sectionId);
    sendSuccess(res, ResponseMessages.PAGE_SECTION.SECTION_DELETED_SUCCESS, null, StatusCodes.OK);
  }
}
