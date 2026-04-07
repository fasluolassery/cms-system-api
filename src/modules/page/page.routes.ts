import { Router } from "express";
import { container } from "../../config";
import type { IPageController } from "./interfaces";
import { TYPES } from "../../constants";
import { requireAuth, requireRole, validate } from "../../shared/middlewares";
import asyncHandler from "express-async-handler";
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
    asyncHandler(pageController.getAllPages.bind(pageController)),
  )
  .post(
    requireAuth,
    requireRole(["ADMIN", "SUPER_ADMIN"]),
    validate(createPageSchema),
    asyncHandler(pageController.createPage.bind(pageController)),
  );

pageRouter.get(
  "/slug/:slug",
  validate(GetPageBySlugParamsSchema, "params"),
  asyncHandler(pageController.getPageBySlug.bind(pageController)),
);

// Public search endpoint for suggestions (title / slug)
pageRouter.get("/search", asyncHandler(pageController.searchPages.bind(pageController)));

pageRouter
  .route("/:pageId")
  .get(
    requireAuth,
    requireRole(["ADMIN", "SUPER_ADMIN"]),
    validate(GetPageByIdParamsSchema, "params"),
    asyncHandler(pageController.getPageById.bind(pageController)),
  )
  .patch(
    requireAuth,
    requireRole(["ADMIN", "SUPER_ADMIN"]),
    validate(updatePageSchema),
    asyncHandler(pageController.updatePage.bind(pageController)),
  )
  .delete(
    requireAuth,
    requireRole(["ADMIN", "SUPER_ADMIN"]),
    validate(GetPageByIdParamsSchema, "params"),
    asyncHandler(pageController.deletePage.bind(pageController)),
  );

export { pageRouter };
