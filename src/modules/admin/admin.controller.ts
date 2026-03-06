import { inject, injectable } from "inversify";
import { TYPES } from "../../constants";
import { IAdminController, IAdminService } from "./interfaces";
import { Response } from "express";
import { AuthRequest } from "../../shared/interfaces/auth-request.interface";
import { sendSuccess } from "../../shared/utils";

@injectable()
export class AdminController implements IAdminController {
  constructor(@inject(TYPES.AdminService) private adminService: IAdminService) {}

  async getAllUsers(_req: AuthRequest, res: Response): Promise<void> {
    const users = await this.adminService.getAllUsers();
    sendSuccess(res, "Users retrieved successfully", users);
  }
}
