import { Router } from "express";
import { container } from "../../config";
import { TYPES } from "../../constants";
import { requireAuth, requireRole, validate } from "../../shared/middlewares";
import type { ITestimonialsController } from "./interfaces";
import {
  CreateTestimonialsSchema,
  UpdateTestimonialsSchema,
  TestimonialsIdParamsSchema,
  PageSectionIdParamsSchema,
} from "./dto";

const testimonialsRouter = Router();
const controller = container.get<ITestimonialsController>(TYPES.TestimonialsController);

testimonialsRouter
  .route("/")
  .post(
    requireAuth,
    requireRole(["ADMIN", "SUPER_ADMIN"]),
    validate(CreateTestimonialsSchema),
    controller.create.bind(controller),
  );

testimonialsRouter
  .route("/:id")
  .get(
    requireAuth,
    requireRole(["ADMIN", "SUPER_ADMIN"]),
    validate(TestimonialsIdParamsSchema, "params"),
    controller.getById.bind(controller),
  )
  .patch(
    requireAuth,
    requireRole(["ADMIN", "SUPER_ADMIN"]),
    validate(TestimonialsIdParamsSchema, "params"),
    validate(UpdateTestimonialsSchema),
    controller.update.bind(controller),
  )
  .delete(
    requireAuth,
    requireRole(["ADMIN", "SUPER_ADMIN"]),
    validate(TestimonialsIdParamsSchema, "params"),
    controller.delete.bind(controller),
  );

testimonialsRouter
  .route("/section/:pageSectionId")
  .get(
    requireAuth,
    requireRole(["ADMIN", "SUPER_ADMIN"]),
    validate(PageSectionIdParamsSchema, "params"),
    controller.getByPageSectionId.bind(controller),
  );

export { testimonialsRouter };
