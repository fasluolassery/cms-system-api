import { Router } from "express";
import { container } from "../../config/inversify.config";
import { TYPES } from "../../constants/types";
import type { IAuthController } from "./interfaces/auth-controller.interface";
import asyncHandler from "express-async-handler";

const authRouter = Router();
const authController = container.get<IAuthController>(TYPES.AuthController);

authRouter.post("/register", asyncHandler(authController.register.bind(authController)));
authRouter.post("/login", asyncHandler(authController.login.bind(authController)));

export { authRouter };
