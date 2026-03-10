import type { Response } from "express";
import type { AuthRequest } from "../../../shared/interfaces/auth-request.interface";

export interface IPageSectionController {
  createSection(req: AuthRequest, res: Response): Promise<void>;
  getSectionsByPage(req: AuthRequest, res: Response): Promise<void>;
  getSectionById(req: AuthRequest, res: Response): Promise<void>;
  updateSection(req: AuthRequest, res: Response): Promise<void>;
  deleteSection(req: AuthRequest, res: Response): Promise<void>;
}
