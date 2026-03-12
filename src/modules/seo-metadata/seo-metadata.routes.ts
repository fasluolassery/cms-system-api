import { Router } from "express";
import { container } from "../../config";
import { TYPES } from "../../constants";
import { requireAuth, requireRole, validate } from "../../shared/middlewares";
import type { ISeoMetadataController } from "./interfaces";
import {
  CreateSeoMetadataSchema,
  UpdateSeoMetadataSchema,
  PageIdParamsSchema,
  SeoMetadataIdParamsSchema,
} from "./dto";

const seoMetadataRouter = Router();
const seoMetadataController = container.get<ISeoMetadataController>(TYPES.SeoMetadataController);

seoMetadataRouter
  .route("/")
  .post(
    requireAuth,
    requireRole(["ADMIN", "SUPER_ADMIN"]),
    validate(CreateSeoMetadataSchema),
    seoMetadataController.createSeoMetadata.bind(seoMetadataController),
  );

seoMetadataRouter
  .route("/:id")
  .get(
    requireAuth,
    requireRole(["ADMIN", "SUPER_ADMIN"]),
    validate(SeoMetadataIdParamsSchema, "params"),
    seoMetadataController.getSeoMetadataById.bind(seoMetadataController),
  )
  .patch(
    requireAuth,
    requireRole(["ADMIN", "SUPER_ADMIN"]),
    validate(SeoMetadataIdParamsSchema, "params"),
    validate(UpdateSeoMetadataSchema),
    seoMetadataController.updateSeoMetadata.bind(seoMetadataController),
  )
  .delete(
    requireAuth,
    requireRole(["ADMIN", "SUPER_ADMIN"]),
    validate(SeoMetadataIdParamsSchema, "params"),
    seoMetadataController.deleteSeoMetadata.bind(seoMetadataController),
  );

seoMetadataRouter
  .route("/page/:pageId")
  .get(
    requireAuth,
    requireRole(["ADMIN", "SUPER_ADMIN"]),
    validate(PageIdParamsSchema, "params"),
    seoMetadataController.getSeoMetadataByPageId.bind(seoMetadataController),
  );

export { seoMetadataRouter };

