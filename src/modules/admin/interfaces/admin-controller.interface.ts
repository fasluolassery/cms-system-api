import type { AuthRequest } from "../../../shared/interfaces/auth-request.interface";
import type { Response } from "express";

export interface IAdminController {
  getAllUsers(req: AuthRequest, res: Response): Promise<void>;
  getUserById(req: AuthRequest, res: Response): Promise<void>;
  blockUser(req: AuthRequest, res: Response): Promise<void>;
  unblockUser(req: AuthRequest, res: Response): Promise<void>;
  deleteUser(req: AuthRequest, res: Response): Promise<void>;
  updateUserRole(req: AuthRequest, res: Response): Promise<void>;
}
