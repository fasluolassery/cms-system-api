import { Router } from "express";
import asyncHandler from "express-async-handler";
import type { IAdminController } from "./interfaces";
import { TYPES } from "../../constants";
import { container } from "../../config";
import { requireAuth, requireRole } from "../../shared/middlewares";

const adminRouter = Router();
const adminController = container.get<IAdminController>(TYPES.AdminController);

adminRouter.get(
  "/users",
  requireAuth,
  requireRole(["ADMIN", "SUPER_ADMIN"]),
  asyncHandler(adminController.getAllUsers.bind(adminController)),
);

export { adminRouter };
