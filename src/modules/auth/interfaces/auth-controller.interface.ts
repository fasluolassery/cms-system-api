import type { Request, Response } from "express";
import type { AuthRequest } from "../../../shared/interfaces/auth-request.interface";

export interface IAuthController {
  register(req: Request, res: Response): Promise<void>;
  login(req: Request, res: Response): Promise<void>;
  guestLogin(req: Request, res: Response): Promise<void>;
  refreshToken(req: Request, res: Response): Promise<void>;
  getCurrentUser(req: AuthRequest, res: Response): Promise<void>;
  logout(req: Request, res: Response): void;
  generatePreviewToken(req: AuthRequest, res: Response): void;
}
