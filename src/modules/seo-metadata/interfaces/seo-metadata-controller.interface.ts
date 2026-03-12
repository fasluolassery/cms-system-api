import type { Response } from "express";
import type { AuthRequest } from "../../../shared/interfaces/auth-request.interface";

export interface ISeoMetadataController {
  createSeoMetadata(req: AuthRequest, res: Response): Promise<void>;
  getSeoMetadataById(req: AuthRequest, res: Response): Promise<void>;
  getSeoMetadataByPageId(req: AuthRequest, res: Response): Promise<void>;
  updateSeoMetadata(req: AuthRequest, res: Response): Promise<void>;
  deleteSeoMetadata(req: AuthRequest, res: Response): Promise<void>;
}

