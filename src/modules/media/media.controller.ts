import { Request, Response } from "express";
import { inject, injectable } from "inversify";
import { IMediaController, IMediaService } from "./interfaces";
import { TYPES, ResponseMessages } from "../../constants";
import { sendSuccess } from "../../shared/utils/response.util";
import { BadRequestError } from "../../shared/errors";

@injectable()
export class MediaController implements IMediaController {
  constructor(@inject(TYPES.MediaService) private mediaService: IMediaService) {}

  async uploadFile(req: Request, res: Response): Promise<void> {
    if (!req.file) {
      throw new BadRequestError(ResponseMessages.MEDIA.NO_FILE_UPLOADED);
    }
    const asset = await this.mediaService.uploadFile(req.file);
    sendSuccess(res, ResponseMessages.MEDIA.UPLOAD_SUCCESS, asset);
  }

  async getMediaById(req: Request, res: Response): Promise<void> {
    const asset = await this.mediaService.getMediaById(req.params.id as string);
    sendSuccess(res, ResponseMessages.MEDIA.FETCH_SUCCESS, asset);
  }

  async getAllMedia(req: Request, res: Response): Promise<void> {
    const page = req.query.page as string | undefined;
    const limit = req.query.limit as string | undefined;
    const sortBy = req.query.sortBy as string | undefined;
    const order = req.query.order as "asc" | "desc" | undefined;
    const search = req.query.search as string | undefined;

    const result = await this.mediaService.getAllMedia({
      ...(page && { page: parseInt(page) }),
      ...(limit && { limit: parseInt(limit) }),
      ...(sortBy && { sortBy }),
      ...(order && { order }),
      ...(search && { search }),
    });
    sendSuccess(res, ResponseMessages.MEDIA.FETCH_ALL_SUCCESS, result);
  }

  async deleteMedia(req: Request, res: Response): Promise<void> {
    const id = req.params.id as string;
    await this.mediaService.deleteMedia(id);
    sendSuccess(res, ResponseMessages.MEDIA.DELETE_SUCCESS);
  }

  async updateMetadata(req: Request, res: Response): Promise<void> {
    const id = req.params.id as string;
    const { altText } = req.body as { altText?: string };
    const asset = await this.mediaService.updateMetadata(id, altText as string);
    sendSuccess(res, ResponseMessages.MEDIA.UPDATE_SUCCESS, asset);
  }
}
