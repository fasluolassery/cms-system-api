import type { Request, Response } from "express";

export interface IHeroBannerController {
  createHeroBanner(req: Request, res: Response): Promise<void>;
  getHeroBannerById(req: Request, res: Response): Promise<void>;
  getHeroBannerByPageSectionId(req: Request, res: Response): Promise<void>;
  updateHeroBanner(req: Request, res: Response): Promise<void>;
  deleteHeroBanner(req: Request, res: Response): Promise<void>;
}
