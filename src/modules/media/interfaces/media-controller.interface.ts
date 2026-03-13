import type { Request, Response } from "express";

export interface IMediaController {
  uploadFile(req: Request, res: Response): Promise<void>;
  getMediaById(req: Request, res: Response): Promise<void>;
  getAllMedia(req: Request, res: Response): Promise<void>;
  deleteMedia(req: Request, res: Response): Promise<void>;
  updateMetadata(req: Request, res: Response): Promise<void>;
}
