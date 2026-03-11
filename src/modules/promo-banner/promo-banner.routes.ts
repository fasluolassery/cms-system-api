import { Router } from "express";
import { container } from "../../config";
import { TYPES } from "../../constants";
import { requireAuth, requireRole, validate } from "../../shared/middlewares";
import type { IPromoBannerController } from "./interfaces";
import {
  CreatePromoBannerSchema,
  UpdatePromoBannerSchema,
  PromoBannerIdParamsSchema,
  PageSectionIdParamsSchema,
} from "./dto";

const promoBannerRouter = Router();
const controller = container.get<IPromoBannerController>(TYPES.PromoBannerController);

promoBannerRouter
  .route("/")
  .post(
    requireAuth,
    requireRole(["ADMIN", "SUPER_ADMIN"]),
    validate(CreatePromoBannerSchema),
    controller.create.bind(controller),
  );

promoBannerRouter
  .route("/:id")
  .get(
    requireAuth,
    requireRole(["ADMIN", "SUPER_ADMIN"]),
    validate(PromoBannerIdParamsSchema, "params"),
    controller.getById.bind(controller),
  )
  .patch(
    requireAuth,
    requireRole(["ADMIN", "SUPER_ADMIN"]),
    validate(PromoBannerIdParamsSchema, "params"),
    validate(UpdatePromoBannerSchema),
    controller.update.bind(controller),
  )
  .delete(
    requireAuth,
    requireRole(["ADMIN", "SUPER_ADMIN"]),
    validate(PromoBannerIdParamsSchema, "params"),
    controller.delete.bind(controller),
  );

promoBannerRouter
  .route("/section/:pageSectionId")
  .get(
    requireAuth,
    requireRole(["ADMIN", "SUPER_ADMIN"]),
    validate(PageSectionIdParamsSchema, "params"),
    controller.getByPageSectionId.bind(controller),
  );

export { promoBannerRouter };
