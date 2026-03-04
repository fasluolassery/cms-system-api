import { Request, Response } from "express";
import { injectable, inject } from "inversify";
import type { IAuthService } from "./interfaces/auth-service.interface";
import type { IAuthController } from "./interfaces/auth-controller.interface";
import { TYPES } from "../../constants/types";

@injectable()
export class AuthController implements IAuthController {
  constructor(
    @inject(TYPES.AuthService) private authService: IAuthService
  ) {}

  async register(req: Request, res: Response): Promise<void> {
    const result = await this.authService.register(req.body);
    res.status(201).json(result);
  }

  async login(req: Request, res: Response): Promise<void> {
    const result = await this.authService.login(req.body);
    res.status(200).json(result);
  }
}
