import { Router } from "express";
import { container } from "../../config";
import { TYPES } from "../../constants";
import { requireAuth, requireRole, validate } from "../../shared/middlewares";
import type { IContentBlockController } from "./interfaces";
import {
  CreateContentBlockSchema,
  UpdateContentBlockSchema,
  ContentBlockIdParamsSchema,
  PageSectionIdParamsSchema,
} from "./dto";

const contentBlockRouter = Router();
const controller = container.get<IContentBlockController>(TYPES.ContentBlockController);

contentBlockRouter
  .route("/")
  .post(
    requireAuth,
    requireRole(["ADMIN", "SUPER_ADMIN"]),
    validate(CreateContentBlockSchema),
    controller.create.bind(controller),
  );

contentBlockRouter
  .route("/:id")
  .get(
    requireAuth,
    requireRole(["ADMIN", "SUPER_ADMIN"]),
    validate(ContentBlockIdParamsSchema, "params"),
    controller.getById.bind(controller),
  )
  .patch(
    requireAuth,
    requireRole(["ADMIN", "SUPER_ADMIN"]),
    validate(ContentBlockIdParamsSchema, "params"),
    validate(UpdateContentBlockSchema),
    controller.update.bind(controller),
  )
  .delete(
    requireAuth,
    requireRole(["ADMIN", "SUPER_ADMIN"]),
    validate(ContentBlockIdParamsSchema, "params"),
    controller.delete.bind(controller),
  );

contentBlockRouter
  .route("/section/:pageSectionId")
  .get(
    requireAuth,
    requireRole(["ADMIN", "SUPER_ADMIN"]),
    validate(PageSectionIdParamsSchema, "params"),
    controller.getByPageSectionId.bind(controller),
  );

export { contentBlockRouter };
