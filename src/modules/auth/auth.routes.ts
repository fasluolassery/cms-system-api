import { Router } from "express";
import { container } from "../../config/inversify.config";
import { TYPES } from "../../constants/types";
import type { IAuthController } from "./interfaces/auth-controller.interface";
import asyncHandler from "express-async-handler";
import { validate } from "../../shared/middlewares/validation.middleware";
import { RegisterSchema, LoginSchema } from "./dtos/auth.dto";

const authRouter = Router();
const authController = container.get<IAuthController>(TYPES.AuthController);

authRouter.post(
  "/register",
  validate(RegisterSchema),
  asyncHandler(authController.register.bind(authController))
);
authRouter.post(
  "/login",
  validate(LoginSchema),
  asyncHandler(authController.login.bind(authController))
);

export { authRouter };
