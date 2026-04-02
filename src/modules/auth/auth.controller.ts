import { Request, Response } from "express";
import { injectable, inject } from "inversify";
import { TYPES } from "../../constants/types";
import { sendSuccess } from "../../shared/utils/response.util";
import { StatusCodes, ResponseMessages } from "../../constants/status-codes.constant";
import { cookieOptions } from "../../config/cookie.config";
import { LoginDto, RegisterDto } from "./dtos";
import { IAuthController, IAuthService } from "./interfaces";
import { AuthRequest } from "../../shared/interfaces/auth-request.interface";
import jwt from "jsonwebtoken";
import { env } from "../../config";

@injectable()
export class AuthController implements IAuthController {
  constructor(@inject(TYPES.AuthService) private authService: IAuthService) {}

  async register(req: Request, res: Response): Promise<void> {
    const result = await this.authService.register(req.body as RegisterDto);
    sendSuccess(res, ResponseMessages.AUTH.REGISTER_SUCCESS, result, StatusCodes.CREATED);
  }

  async login(req: Request, res: Response): Promise<void> {
    const { user, accessToken, refreshToken } = await this.authService.login(req.body as LoginDto);
    res.cookie("refreshToken", refreshToken, cookieOptions);

    sendSuccess(res, ResponseMessages.AUTH.LOGIN_SUCCESS, { user, accessToken }, StatusCodes.OK);
  }

  async guestLogin(_req: Request, res: Response): Promise<void> {
    const { user, accessToken, refreshToken } = await this.authService.guestLogin();
    res.cookie("refreshToken", refreshToken, cookieOptions);

    sendSuccess(res, ResponseMessages.AUTH.LOGIN_SUCCESS, { user, accessToken }, StatusCodes.OK);
  }

  async refreshToken(req: Request, res: Response): Promise<void> {
    const refreshToken = req.cookies.refreshToken as string;
    const { accessToken, refreshToken: newRefreshToken } =
      await this.authService.refreshToken(refreshToken);

    res.cookie("refreshToken", newRefreshToken, cookieOptions);
    sendSuccess(res, ResponseMessages.AUTH.TOKEN_REFRESH_SUCCESS, { accessToken }, StatusCodes.OK);
  }

  async getCurrentUser(req: AuthRequest, res: Response): Promise<void> {
    const user = await this.authService.getCurrentUser(req.user!.id);
    sendSuccess(res, ResponseMessages.AUTH.FETCH_USER_SUCCESS, user, StatusCodes.OK);
  }

  logout(_req: Request, res: Response): void {
    res.clearCookie("refreshToken", cookieOptions);
    sendSuccess(res, ResponseMessages.AUTH.LOGOUT_SUCCESS, null, StatusCodes.OK);
  }

  generatePreviewToken(req: AuthRequest, res: Response): void {
    // Create a short-lived preview token for editors
    const userId = req.user!.id;
    const token = jwt.sign({ type: "preview", userId }, env.JWT_ACCESS_SECRET, {
      expiresIn: "15m",
    });

    sendSuccess(res, "Preview token created", { previewToken: token }, StatusCodes.OK);
  }
}
