import { Router } from "express";
import { container } from "../../config";
import { TYPES } from "../../constants";
import { requireAuth, requireRole, validate } from "../../shared/middlewares";
import type { IFeaturedCategoriesController } from "./interfaces";
import {
  CreateFeaturedCategoriesSchema,
  UpdateFeaturedCategoriesSchema,
  FeaturedCategoriesIdParamsSchema,
  PageSectionIdParamsSchema,
} from "./dto";

const featuredCategoriesRouter = Router();
const controller = container.get<IFeaturedCategoriesController>(TYPES.FeaturedCategoriesController);

featuredCategoriesRouter
  .route("/")
  .post(
    requireAuth,
    requireRole(["ADMIN", "SUPER_ADMIN"]),
    validate(CreateFeaturedCategoriesSchema),
    controller.create.bind(controller),
  );

featuredCategoriesRouter
  .route("/:id")
  .get(
    requireAuth,
    requireRole(["ADMIN", "SUPER_ADMIN"]),
    validate(FeaturedCategoriesIdParamsSchema, "params"),
    controller.getById.bind(controller),
  )
  .patch(
    requireAuth,
    requireRole(["ADMIN", "SUPER_ADMIN"]),
    validate(FeaturedCategoriesIdParamsSchema, "params"),
    validate(UpdateFeaturedCategoriesSchema),
    controller.update.bind(controller),
  )
  .delete(
    requireAuth,
    requireRole(["ADMIN", "SUPER_ADMIN"]),
    validate(FeaturedCategoriesIdParamsSchema, "params"),
    controller.delete.bind(controller),
  );

featuredCategoriesRouter
  .route("/section/:pageSectionId")
  .get(
    requireAuth,
    requireRole(["ADMIN", "SUPER_ADMIN"]),
    validate(PageSectionIdParamsSchema, "params"),
    controller.getByPageSectionId.bind(controller),
  );

export { featuredCategoriesRouter };
