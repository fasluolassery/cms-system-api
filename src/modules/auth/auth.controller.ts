import { Request, Response } from "express";
import { injectable, inject } from "inversify";
import type { IAuthService } from "./interfaces/auth-service.interface";
import type { IAuthController } from "./interfaces/auth-controller.interface";
import { TYPES } from "../../constants/types";
import { sendSuccess } from "../../shared/utils/response.util";
import { StatusCodes, ResponseMessages } from "../../constants/status-codes.constant";
import { cookieOptions } from "../../config/cookie.config";

@injectable()
export class AuthController implements IAuthController {
  constructor(
    @inject(TYPES.AuthService) private authService: IAuthService
  ) {}

  async register(req: Request, res: Response): Promise<void> {
    const result = await this.authService.register(req.body);
    sendSuccess(res, ResponseMessages.AUTH.REGISTER_SUCCESS, result, StatusCodes.CREATED);
  }

  async login(req: Request, res: Response): Promise<void> {
    const { user, accessToken, refreshToken } = await this.authService.login(req.body);
    res.cookie("refreshToken", refreshToken, cookieOptions);

    sendSuccess(res, ResponseMessages.AUTH.LOGIN_SUCCESS, { user, accessToken }, StatusCodes.OK);
  }
}
