import { Router } from "express";
import { container } from "../../config";
import { TYPES } from "../../constants";
import { requireAuth, requireRole, validate } from "../../shared/middlewares";
import type { IMenuController } from "./interfaces";
import { CreateMenuSchema, UpdateMenuSchema, MenuIdParamsSchema } from "./dto";

const menuRouter = Router();
const controller = container.get<IMenuController>(TYPES.MenuController);

menuRouter
  .route("/")
  .get(requireAuth, requireRole(["ADMIN", "SUPER_ADMIN"]), controller.getAllMenus.bind(controller))
  .post(
    requireAuth,
    requireRole(["ADMIN", "SUPER_ADMIN"]),
    validate(CreateMenuSchema),
    controller.createMenu.bind(controller),
  );

menuRouter.get("/location/:location", controller.getMenuByLocation.bind(controller));

menuRouter
  .route("/:id")
  .get(
    requireAuth,
    requireRole(["ADMIN", "SUPER_ADMIN"]),
    validate(MenuIdParamsSchema, "params"),
    controller.getMenuById.bind(controller),
  )
  .patch(
    requireAuth,
    requireRole(["ADMIN", "SUPER_ADMIN"]),
    validate(MenuIdParamsSchema, "params"),
    validate(UpdateMenuSchema),
    controller.updateMenu.bind(controller),
  )
  .delete(
    requireAuth,
    requireRole(["ADMIN", "SUPER_ADMIN"]),
    validate(MenuIdParamsSchema, "params"),
    controller.deleteMenu.bind(controller),
  );

export { menuRouter };
