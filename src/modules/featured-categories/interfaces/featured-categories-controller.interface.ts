import type { Response } from "express";
import type { AuthRequest } from "../../../shared/interfaces/auth-request.interface";

export interface IFeaturedCategoriesController {
  create(req: AuthRequest, res: Response): Promise<void>;
  getById(req: AuthRequest, res: Response): Promise<void>;
  getByPageSectionId(req: AuthRequest, res: Response): Promise<void>;
  update(req: AuthRequest, res: Response): Promise<void>;
  delete(req: AuthRequest, res: Response): Promise<void>;
}
