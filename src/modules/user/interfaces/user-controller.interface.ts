import type { Response } from "express";
import type { AuthRequest } from "../../../shared/interfaces/auth-request.interface";

export interface IUserController {
  getMe(req: AuthRequest, res: Response): Promise<void>;
  updateMe(req: AuthRequest, res: Response): Promise<void>;
  deleteMe(req: AuthRequest, res: Response): Promise<void>;
}
