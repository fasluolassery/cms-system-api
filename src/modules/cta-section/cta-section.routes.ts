import { Router } from "express";
import { container } from "../../config";
import { TYPES } from "../../constants";
import { requireAuth, requireRole, validate } from "../../shared/middlewares";
import type { ICtaSectionController } from "./interfaces";
import {
  CreateCtaSectionSchema,
  UpdateCtaSectionSchema,
  CtaSectionIdParamsSchema,
  PageSectionIdParamsSchema,
} from "./dto";

const ctaSectionRouter = Router();
const controller = container.get<ICtaSectionController>(TYPES.CtaSectionController);

ctaSectionRouter
  .route("/")
  .post(
    requireAuth,
    requireRole(["ADMIN", "SUPER_ADMIN"]),
    validate(CreateCtaSectionSchema),
    controller.create.bind(controller),
  );

ctaSectionRouter
  .route("/:id")
  .get(
    requireAuth,
    requireRole(["ADMIN", "SUPER_ADMIN"]),
    validate(CtaSectionIdParamsSchema, "params"),
    controller.getById.bind(controller),
  )
  .patch(
    requireAuth,
    requireRole(["ADMIN", "SUPER_ADMIN"]),
    validate(CtaSectionIdParamsSchema, "params"),
    validate(UpdateCtaSectionSchema),
    controller.update.bind(controller),
  )
  .delete(
    requireAuth,
    requireRole(["ADMIN", "SUPER_ADMIN"]),
    validate(CtaSectionIdParamsSchema, "params"),
    controller.delete.bind(controller),
  );

ctaSectionRouter
  .route("/section/:pageSectionId")
  .get(
    requireAuth,
    requireRole(["ADMIN", "SUPER_ADMIN"]),
    validate(PageSectionIdParamsSchema, "params"),
    controller.getByPageSectionId.bind(controller),
  );

export { ctaSectionRouter };
