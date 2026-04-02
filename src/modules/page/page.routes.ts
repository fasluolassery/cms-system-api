import { Router } from "express";
import { container } from "../../config";
import type { IPageController } from "./interfaces";
import { TYPES } from "../../constants";
import { requireAuth, requireRole, validate } from "../../shared/middlewares";
import {
  createPageSchema,
  GetPageByIdParamsSchema,
  GetPageBySlugParamsSchema,
  updatePageSchema,
} from "./dto";

const pageRouter = Router();
const pageController = container.get<IPageController>(TYPES.PageController);

pageRouter
  .route("/")
  .get(
    requireAuth,
    requireRole(["ADMIN", "SUPER_ADMIN"]),
    pageController.getAllPages.bind(pageController),
  )
  .post(
    requireAuth,
    requireRole(["ADMIN", "SUPER_ADMIN"]),
    validate(createPageSchema),
    pageController.createPage.bind(pageController),
  );

pageRouter.get(
  "/slug/:slug",
  validate(GetPageBySlugParamsSchema, "params"),
  pageController.getPageBySlug.bind(pageController),
);

// Public search endpoint for suggestions (title / slug)
pageRouter.get("/search", pageController.searchPages.bind(pageController));

pageRouter
  .route("/:pageId")
  .get(
    requireAuth,
    requireRole(["ADMIN", "SUPER_ADMIN"]),
    validate(GetPageByIdParamsSchema, "params"),
    pageController.getPageById.bind(pageController),
  )
  .patch(
    requireAuth,
    requireRole(["ADMIN", "SUPER_ADMIN"]),
    validate(updatePageSchema),
    pageController.updatePage.bind(pageController),
  )
  .delete(
    requireAuth,
    requireRole(["ADMIN", "SUPER_ADMIN"]),
    validate(GetPageByIdParamsSchema, "params"),
    pageController.deletePage.bind(pageController),
  );

export { pageRouter };
