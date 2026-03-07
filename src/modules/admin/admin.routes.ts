import { Router } from "express";
import asyncHandler from "express-async-handler";
import type { IAdminController } from "./interfaces";
import { TYPES } from "../../constants";
import { container } from "../../config";
import { requireAuth, requireRole, validate } from "../../shared/middlewares";
import { GetUserByIdParamsSchema, updateUserRoleDto } from "./dtos";

const adminRouter = Router();
const adminController = container.get<IAdminController>(TYPES.AdminController);

adminRouter.get(
  "/users",
  requireAuth,
  requireRole(["ADMIN", "SUPER_ADMIN"]),
  asyncHandler(adminController.getAllUsers.bind(adminController)),
);

adminRouter.get(
  "/users/:id",
  requireAuth,
  requireRole(["ADMIN", "SUPER_ADMIN"]),
  validate(GetUserByIdParamsSchema, "params"),
  asyncHandler(adminController.getUserById.bind(adminController)),
);

adminRouter.patch(
  "/users/:id/block",
  requireAuth,
  requireRole(["ADMIN", "SUPER_ADMIN"]),
  validate(GetUserByIdParamsSchema, "params"),
  asyncHandler(adminController.blockUser.bind(adminController)),
);

adminRouter.patch(
  "/users/:id/unblock",
  requireAuth,
  requireRole(["ADMIN", "SUPER_ADMIN"]),
  validate(GetUserByIdParamsSchema, "params"),
  asyncHandler(adminController.unblockUser.bind(adminController)),
);

adminRouter.delete(
  "/users/:id",
  requireAuth,
  requireRole(["SUPER_ADMIN"]),
  validate(GetUserByIdParamsSchema, "params"),
  asyncHandler(adminController.deleteUser.bind(adminController)),
);

adminRouter.patch(
  "/users/:id/role",
  requireAuth,
  requireRole(["SUPER_ADMIN"]),
  validate(GetUserByIdParamsSchema, "params"),
  validate(updateUserRoleDto),
  asyncHandler(adminController.updateUserRole.bind(adminController)),
);

export { adminRouter };
