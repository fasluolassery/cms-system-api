import type { Response } from "express";
import { inject, injectable } from "inversify";
import { TYPES, ResponseMessages } from "../../constants";
import type { AuthRequest } from "../../shared/interfaces/auth-request.interface";
import { sendSuccess } from "../../shared/utils";
import type { ISeoMetadataController, ISeoMetadataService } from "./interfaces";
import type { CreateSeoMetadataDto, UpdateSeoMetadataDto } from "./dto";

@injectable()
export class SeoMetadataController implements ISeoMetadataController {
  constructor(
    @inject(TYPES.SeoMetadataService)
    private readonly seoMetadataService: ISeoMetadataService,
  ) {}

  async createSeoMetadata(req: AuthRequest, res: Response): Promise<void> {
    const userId = req.user!.id;
    const data = req.body as CreateSeoMetadataDto;
    const metadata = await this.seoMetadataService.createSeoMetadata(data, userId);
    sendSuccess(res, ResponseMessages.SEO_METADATA.METADATA_CREATED_SUCCESS, metadata);
  }

  async getSeoMetadataById(req: AuthRequest, res: Response): Promise<void> {
    const { id } = req.params;
    const metadata = await this.seoMetadataService.getSeoMetadataById(id as string);
    sendSuccess(res, ResponseMessages.SEO_METADATA.METADATA_FETCHED_SUCCESS, metadata);
  }

  async getSeoMetadataByPageId(req: AuthRequest, res: Response): Promise<void> {
    const { pageId } = req.params;
    const metadata = await this.seoMetadataService.getSeoMetadataByPageId(pageId as string);
    sendSuccess(res, ResponseMessages.SEO_METADATA.METADATA_FETCHED_SUCCESS, metadata);
  }

  async updateSeoMetadata(req: AuthRequest, res: Response): Promise<void> {
    const userId = req.user!.id;
    const { id } = req.params;
    const data = req.body as UpdateSeoMetadataDto;
    const metadata = await this.seoMetadataService.updateSeoMetadata(id as string, data, userId);
    sendSuccess(res, ResponseMessages.SEO_METADATA.METADATA_UPDATED_SUCCESS, metadata);
  }

  async deleteSeoMetadata(req: AuthRequest, res: Response): Promise<void> {
    const { id } = req.params;
    await this.seoMetadataService.deleteSeoMetadata(id as string);
    sendSuccess(res, ResponseMessages.SEO_METADATA.METADATA_DELETED_SUCCESS);
  }
}

