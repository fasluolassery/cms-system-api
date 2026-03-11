import { Response } from "express";
import { inject, injectable } from "inversify";
import { IHeroBannerController, IHeroBannerService } from "./interfaces";
import { TYPES, ResponseMessages } from "../../constants";
import { AuthRequest } from "../../shared/interfaces/auth-request.interface";
import { sendSuccess } from "../../shared/utils/response.util";
import { CreateHeroBannerDto, UpdateHeroBannerDto } from "./dto";

@injectable()
export class HeroBannerController implements IHeroBannerController {
  constructor(@inject(TYPES.HeroBannerService) private heroBannerService: IHeroBannerService) {}

  async createHeroBanner(req: AuthRequest, res: Response): Promise<void> {
    const userId = req.user!.id;
    const data = req.body as CreateHeroBannerDto;
    const banner = await this.heroBannerService.createHeroBanner(data, userId);
    sendSuccess(res, ResponseMessages.HERO_BANNER.BANNER_CREATED_SUCCESS, banner);
  }

  async getHeroBannerById(req: AuthRequest, res: Response): Promise<void> {
    const { id } = req.params;
    const banner = await this.heroBannerService.getHeroBannerById(id as string);
    sendSuccess(res, ResponseMessages.HERO_BANNER.BANNER_FETCHED_SUCCESS, banner);
  }

  async getHeroBannerByPageSectionId(req: AuthRequest, res: Response): Promise<void> {
    const { pageSectionId } = req.params;
    const banner = await this.heroBannerService.getHeroBannerByPageSectionId(
      pageSectionId as string,
    );
    sendSuccess(res, ResponseMessages.HERO_BANNER.BANNER_FETCHED_SUCCESS, banner);
  }

  async updateHeroBanner(req: AuthRequest, res: Response): Promise<void> {
    const userId = req.user!.id;
    const { id } = req.params;
    const data = req.body as UpdateHeroBannerDto;
    const banner = await this.heroBannerService.updateHeroBanner(id as string, data, userId);
    sendSuccess(res, ResponseMessages.HERO_BANNER.BANNER_UPDATED_SUCCESS, banner);
  }

  async deleteHeroBanner(req: AuthRequest, res: Response): Promise<void> {
    const { id } = req.params;
    await this.heroBannerService.deleteHeroBanner(id as string);
    sendSuccess(res, ResponseMessages.HERO_BANNER.BANNER_DELETED_SUCCESS);
  }
}
