import { Response } from "express";
import { inject, injectable } from "inversify";
import { IPromoBannerController, IPromoBannerService } from "./interfaces";
import { TYPES, ResponseMessages } from "../../constants";
import { AuthRequest } from "../../shared/interfaces/auth-request.interface";
import { sendSuccess } from "../../shared/utils/response.util";
import { CreatePromoBannerDto, UpdatePromoBannerDto } from "./dto";

@injectable()
export class PromoBannerController implements IPromoBannerController {
  constructor(@inject(TYPES.PromoBannerService) private service: IPromoBannerService) {}

  async create(req: AuthRequest, res: Response): Promise<void> {
    const userId = req.user!.id;
    const data = req.body as CreatePromoBannerDto;
    const result = await this.service.create(data, userId);
    sendSuccess(res, ResponseMessages.PROMO_BANNER.BANNER_CREATED_SUCCESS, result);
  }

  async getById(req: AuthRequest, res: Response): Promise<void> {
    const { id } = req.params;
    const result = await this.service.getById(id as string);
    sendSuccess(res, ResponseMessages.PROMO_BANNER.BANNER_FETCHED_SUCCESS, result);
  }

  async getByPageSectionId(req: AuthRequest, res: Response): Promise<void> {
    const { pageSectionId } = req.params;
    const result = await this.service.getByPageSectionId(pageSectionId as string);
    sendSuccess(res, ResponseMessages.PROMO_BANNER.BANNER_FETCHED_SUCCESS, result);
  }

  async update(req: AuthRequest, res: Response): Promise<void> {
    const userId = req.user!.id;
    const { id } = req.params;
    const data = req.body as UpdatePromoBannerDto;
    const result = await this.service.update(id as string, data, userId);
    sendSuccess(res, ResponseMessages.PROMO_BANNER.BANNER_UPDATED_SUCCESS, result);
  }

  async delete(req: AuthRequest, res: Response): Promise<void> {
    const { id } = req.params;
    await this.service.delete(id as string);
    sendSuccess(res, ResponseMessages.PROMO_BANNER.BANNER_DELETED_SUCCESS);
  }
}
