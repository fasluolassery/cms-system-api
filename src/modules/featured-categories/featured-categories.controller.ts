import { Response } from "express";
import { inject, injectable } from "inversify";
import { IFeaturedCategoriesController, IFeaturedCategoriesService } from "./interfaces";
import { TYPES, ResponseMessages } from "../../constants";
import { AuthRequest } from "../../shared/interfaces/auth-request.interface";
import { sendSuccess } from "../../shared/utils/response.util";
import { CreateFeaturedCategoriesDto, UpdateFeaturedCategoriesDto } from "./dto";

@injectable()
export class FeaturedCategoriesController implements IFeaturedCategoriesController {
  constructor(
    @inject(TYPES.FeaturedCategoriesService) private service: IFeaturedCategoriesService,
  ) {}

  async create(req: AuthRequest, res: Response): Promise<void> {
    const userId = req.user!.id;
    const data = req.body as CreateFeaturedCategoriesDto;
    const result = await this.service.create(data, userId);
    sendSuccess(res, ResponseMessages.FEATURED_CATEGORIES.CATEGORIES_CREATED_SUCCESS, result);
  }

  async getById(req: AuthRequest, res: Response): Promise<void> {
    const { id } = req.params;
    const result = await this.service.getById(id as string);
    sendSuccess(res, ResponseMessages.FEATURED_CATEGORIES.CATEGORIES_FETCHED_SUCCESS, result);
  }

  async getByPageSectionId(req: AuthRequest, res: Response): Promise<void> {
    const { pageSectionId } = req.params;
    const result = await this.service.getByPageSectionId(pageSectionId as string);
    sendSuccess(res, ResponseMessages.FEATURED_CATEGORIES.CATEGORIES_FETCHED_SUCCESS, result);
  }

  async update(req: AuthRequest, res: Response): Promise<void> {
    const userId = req.user!.id;
    const { id } = req.params;
    const data = req.body as UpdateFeaturedCategoriesDto;
    const result = await this.service.update(id as string, data, userId);
    sendSuccess(res, ResponseMessages.FEATURED_CATEGORIES.CATEGORIES_UPDATED_SUCCESS, result);
  }

  async delete(req: AuthRequest, res: Response): Promise<void> {
    const { id } = req.params;
    await this.service.delete(id as string);
    sendSuccess(res, ResponseMessages.FEATURED_CATEGORIES.CATEGORIES_DELETED_SUCCESS);
  }
}
