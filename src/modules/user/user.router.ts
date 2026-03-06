import { Router } from "express";
import { container } from "../../config/inversify.config";
import { TYPES } from "../../constants/types";
import type { IUserController } from "./interfaces";
import asyncHandler from "express-async-handler";
import { requireAuth } from "../../shared/middlewares";

import { validate } from "../../shared/middlewares";
import { UpdateUserSchema } from "./dtos/update-user.dto";

const userRouter = Router();
const userController = container.get<IUserController>(TYPES.UserController);

userRouter
  .route("/me")
  .get(requireAuth, asyncHandler(userController.getMe.bind(userController)))
  .put(
    requireAuth,
    validate(UpdateUserSchema),
    asyncHandler(userController.updateMe.bind(userController)),
  )
  .delete(requireAuth, asyncHandler(userController.deleteMe.bind(userController)));

export { userRouter };
