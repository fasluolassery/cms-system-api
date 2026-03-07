import { inject, injectable } from "inversify";
import { ResponseMessages, TYPES } from "../../constants";
import { IAdminController, IAdminService } from "./interfaces";
import { Response } from "express";
import { AuthRequest } from "../../shared/interfaces/auth-request.interface";
import { sendSuccess } from "../../shared/utils";
import { UpdateUserRoleDto } from "./dtos";

@injectable()
export class AdminController implements IAdminController {
  constructor(@inject(TYPES.AdminService) private adminService: IAdminService) {}

  async getAllUsers(_req: AuthRequest, res: Response): Promise<void> {
    const users = await this.adminService.getAllUsers();
    sendSuccess(res, ResponseMessages.ADMIN.USERS_FETCHED_SUCCESS, users);
  }

  async getUserById(req: AuthRequest, res: Response): Promise<void> {
    const userId = req.params.id as string;
    const user = await this.adminService.getUserById(userId);
    sendSuccess(res, ResponseMessages.ADMIN.USER_FETCHED_SUCCESS, user);
  }

  async blockUser(req: AuthRequest, res: Response): Promise<void> {
    const userId = req.params.id as string;
    await this.adminService.blockUser(userId);
    sendSuccess(res, ResponseMessages.ADMIN.USER_BLOCKED_SUCCESS);
  }

  async unblockUser(req: AuthRequest, res: Response): Promise<void> {
    const userId = req.params.id as string;
    await this.adminService.unblockUser(userId);
    sendSuccess(res, ResponseMessages.ADMIN.USER_UNBLOCKED_SUCCESS);
  }

  async deleteUser(req: AuthRequest, res: Response): Promise<void> {
    const userId = req.params.id as string;
    await this.adminService.deleteUser(userId);
    sendSuccess(res, ResponseMessages.ADMIN.USER_DELETED_SUCCESS);
  }

  async updateUserRole(req: AuthRequest, res: Response): Promise<void> {
    const userId = req.params.id as string;
    await this.adminService.updateUserRole(userId, req.body as UpdateUserRoleDto);
    sendSuccess(res, ResponseMessages.ADMIN.USER_ROLE_UPDATED_SUCCESS);
  }
}
