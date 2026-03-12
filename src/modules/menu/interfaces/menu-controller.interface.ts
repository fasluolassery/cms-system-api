import type { Response } from "express";
import type { AuthRequest } from "../../../shared/interfaces/auth-request.interface";

export interface IMenuController {
  createMenu(req: AuthRequest, res: Response): Promise<void>;
  getMenuById(req: AuthRequest, res: Response): Promise<void>;
  getAllMenus(req: AuthRequest, res: Response): Promise<void>;
  updateMenu(req: AuthRequest, res: Response): Promise<void>;
  deleteMenu(req: AuthRequest, res: Response): Promise<void>;
}
