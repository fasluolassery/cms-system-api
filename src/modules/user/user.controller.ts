import { Response } from "express";
import { inject, injectable } from "inversify";
import { IUserController, IUserService } from "./interfaces";
import { TYPES } from "../../constants";
import { AuthRequest } from "../../shared/interfaces/auth-request.interface";
import { sendSuccess } from "../../shared/utils/response.util";
import { ResponseMessages } from "../../constants/status-codes.constant";
import { UpdateUserDto } from "./dtos";

@injectable()
export class UserController implements IUserController {
  constructor(@inject(TYPES.UserService) private userService: IUserService) {}

  async getMe(req: AuthRequest, res: Response): Promise<void> {
    const userId = req.user!.id;
    const user = await this.userService.getMe(userId);

    sendSuccess(res, ResponseMessages.USER.FETCH_PROFILE_SUCCESS, user);
  }

  async updateMe(req: AuthRequest, res: Response): Promise<void> {
    const userId = req.user!.id;
    const updateData = req.body as UpdateUserDto;

    const updatedUser = await this.userService.updateMe(userId, updateData);
    sendSuccess(res, ResponseMessages.USER.UPDATE_PROFILE_SUCCESS, updatedUser);
  }

  async deleteMe(req: AuthRequest, res: Response): Promise<void> {
    const userId = req.user!.id;
    await this.userService.deleteMe(userId);

    sendSuccess(res, ResponseMessages.USER.DELETE_SUCCESS);
  }
}
