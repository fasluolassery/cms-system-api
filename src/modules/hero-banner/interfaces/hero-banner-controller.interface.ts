import type { Response } from "express";
import type { AuthRequest } from "../../../shared/interfaces/auth-request.interface";

export interface IHeroBannerController {
  createHeroBanner(req: AuthRequest, res: Response): Promise<void>;
  getHeroBannerById(req: AuthRequest, res: Response): Promise<void>;
  getHeroBannerByPageSectionId(req: AuthRequest, res: Response): Promise<void>;
  updateHeroBanner(req: AuthRequest, res: Response): Promise<void>;
  deleteHeroBanner(req: AuthRequest, res: Response): Promise<void>;
}
