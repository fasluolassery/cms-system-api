import { Router } from "express";
import { container } from "../../config/inversify.config";
import { TYPES } from "../../constants/types";
import type { IAuthController } from "./interfaces/auth-controller.interface";
import asyncHandler from "express-async-handler";
import { validate } from "../../shared/middlewares/validation.middleware";
import { LoginSchema, RegisterSchema } from "./dtos";
import { requireAuth } from "../../shared/middlewares";

const authRouter = Router();
const authController = container.get<IAuthController>(TYPES.AuthController);

authRouter.post(
  "/register",
  validate(RegisterSchema),
  asyncHandler(authController.register.bind(authController)),
);

authRouter.post(
  "/login",
  validate(LoginSchema),
  asyncHandler(authController.login.bind(authController)),
);

authRouter.post("/guest-login", asyncHandler(authController.guestLogin.bind(authController)));

authRouter.post("/refresh-token", asyncHandler(authController.refreshToken.bind(authController)));

authRouter.get(
  "/me",
  requireAuth,
  asyncHandler(authController.getCurrentUser.bind(authController)),
);

authRouter.post("/logout", asyncHandler(authController.logout.bind(authController)));

// Preview token for editors (short-lived)
authRouter.post(
  "/preview-token",
  requireAuth,
  asyncHandler(authController.generatePreviewToken.bind(authController)),
);

export { authRouter };
