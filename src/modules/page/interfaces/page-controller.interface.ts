import type { AuthRequest } from "../../../shared/interfaces/auth-request.interface";
import type { Response } from "express";

export interface IPageController {
  createPage(req: AuthRequest, res: Response): Promise<void>;
  getPageById(req: AuthRequest, res: Response): Promise<void>;
  getPageBySlug(req: AuthRequest, res: Response): Promise<void>;
  searchPages(req: AuthRequest, res: Response): Promise<void>;
  getAllPages(req: AuthRequest, res: Response): Promise<void>;
  updatePage(req: AuthRequest, res: Response): Promise<void>;
  deletePage(req: AuthRequest, res: Response): Promise<void>;
}
