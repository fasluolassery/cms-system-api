import { Router } from "express";
import { container } from "../../config";
import { TYPES } from "../../constants";
import { requireAuth, requireRole, validate } from "../../shared/middlewares";
import type { IPageSectionController } from "./interfaces";
import {
  PageIdParamsSchema,
  PageSectionIdParamsSchema,
  createPageSectionSchema,
  updatePageSectionSchema,
} from "./dto";

const pageSectionRouter = Router({ mergeParams: true });
const pageSectionController = container.get<IPageSectionController>(TYPES.PageSectionController);

pageSectionRouter
  .route("/")
  .get(
    requireAuth,
    requireRole(["ADMIN", "SUPER_ADMIN"]),
    validate(PageIdParamsSchema, "params"),
    pageSectionController.getSectionsByPage.bind(pageSectionController),
  )
  .post(
    requireAuth,
    requireRole(["ADMIN", "SUPER_ADMIN"]),
    validate(PageIdParamsSchema, "params"),
    validate(createPageSectionSchema),
    pageSectionController.createSection.bind(pageSectionController),
  );

pageSectionRouter
  .route("/:sectionId")
  .get(
    requireAuth,
    requireRole(["ADMIN", "SUPER_ADMIN"]),
    validate(PageSectionIdParamsSchema, "params"),
    pageSectionController.getSectionById.bind(pageSectionController),
  )
  .patch(
    requireAuth,
    requireRole(["ADMIN", "SUPER_ADMIN"]),
    validate(PageSectionIdParamsSchema, "params"),
    validate(updatePageSectionSchema),
    pageSectionController.updateSection.bind(pageSectionController),
  )
  .delete(
    requireAuth,
    requireRole(["ADMIN", "SUPER_ADMIN"]),
    validate(PageSectionIdParamsSchema, "params"),
    pageSectionController.deleteSection.bind(pageSectionController),
  );

export { pageSectionRouter };
