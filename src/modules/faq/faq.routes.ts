import { Router } from "express";
import { container } from "../../config";
import { TYPES } from "../../constants";
import { requireAuth, requireRole, validate } from "../../shared/middlewares";
import type { IFaqController } from "./interfaces";
import {
  CreateFaqSchema,
  UpdateFaqSchema,
  FaqIdParamsSchema,
  PageSectionIdParamsSchema,
} from "./dto";

const faqRouter = Router();
const controller = container.get<IFaqController>(TYPES.FaqController);

faqRouter
  .route("/")
  .post(
    requireAuth,
    requireRole(["ADMIN", "SUPER_ADMIN"]),
    validate(CreateFaqSchema),
    controller.create.bind(controller),
  );

faqRouter
  .route("/:id")
  .get(
    requireAuth,
    requireRole(["ADMIN", "SUPER_ADMIN"]),
    validate(FaqIdParamsSchema, "params"),
    controller.getById.bind(controller),
  )
  .patch(
    requireAuth,
    requireRole(["ADMIN", "SUPER_ADMIN"]),
    validate(FaqIdParamsSchema, "params"),
    validate(UpdateFaqSchema),
    controller.update.bind(controller),
  )
  .delete(
    requireAuth,
    requireRole(["ADMIN", "SUPER_ADMIN"]),
    validate(FaqIdParamsSchema, "params"),
    controller.delete.bind(controller),
  );

faqRouter
  .route("/section/:pageSectionId")
  .get(
    requireAuth,
    requireRole(["ADMIN", "SUPER_ADMIN"]),
    validate(PageSectionIdParamsSchema, "params"),
    controller.getByPageSectionId.bind(controller),
  );

export { faqRouter };
