import { Response } from "express";
import { inject, injectable } from "inversify";
import { ICtaSectionController, ICtaSectionService } from "./interfaces";
import { TYPES, ResponseMessages } from "../../constants";
import { AuthRequest } from "../../shared/interfaces/auth-request.interface";
import { sendSuccess } from "../../shared/utils/response.util";
import { CreateCtaSectionDto, UpdateCtaSectionDto } from "./dto";

@injectable()
export class CtaSectionController implements ICtaSectionController {
  constructor(@inject(TYPES.CtaSectionService) private service: ICtaSectionService) {}

  async create(req: AuthRequest, res: Response): Promise<void> {
    const userId = req.user!.id;
    const data = req.body as CreateCtaSectionDto;
    const result = await this.service.create(data, userId);
    sendSuccess(res, ResponseMessages.CTA_SECTION.SECTION_CREATED_SUCCESS, result);
  }

  async getById(req: AuthRequest, res: Response): Promise<void> {
    const { id } = req.params;
    const result = await this.service.getById(id as string);
    sendSuccess(res, ResponseMessages.CTA_SECTION.SECTION_FETCHED_SUCCESS, result);
  }

  async getByPageSectionId(req: AuthRequest, res: Response): Promise<void> {
    const { pageSectionId } = req.params;
    const result = await this.service.getByPageSectionId(pageSectionId as string);
    sendSuccess(res, ResponseMessages.CTA_SECTION.SECTION_FETCHED_SUCCESS, result);
  }

  async update(req: AuthRequest, res: Response): Promise<void> {
    const userId = req.user!.id;
    const { id } = req.params;
    const data = req.body as UpdateCtaSectionDto;
    const result = await this.service.update(id as string, data, userId);
    sendSuccess(res, ResponseMessages.CTA_SECTION.SECTION_UPDATED_SUCCESS, result);
  }

  async delete(req: AuthRequest, res: Response): Promise<void> {
    const { id } = req.params;
    await this.service.delete(id as string);
    sendSuccess(res, ResponseMessages.CTA_SECTION.SECTION_DELETED_SUCCESS);
  }
}
