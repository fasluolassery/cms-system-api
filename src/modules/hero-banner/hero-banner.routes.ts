import { Router } from "express";
import { container } from "../../config";
import { TYPES } from "../../constants";
import { requireAuth, requireRole, validate } from "../../shared/middlewares";
import type { IHeroBannerController } from "./interfaces";
import {
  CreateHeroBannerSchema,
  UpdateHeroBannerSchema,
  HeroBannerIdParamsSchema,
  PageSectionIdParamsSchema,
} from "./dto";

const heroBannerRouter = Router();
const heroBannerController = container.get<IHeroBannerController>(TYPES.HeroBannerController);

heroBannerRouter
  .route("/")
  .post(
    requireAuth,
    requireRole(["ADMIN", "SUPER_ADMIN"]),
    validate(CreateHeroBannerSchema),
    heroBannerController.createHeroBanner.bind(heroBannerController),
  );

heroBannerRouter
  .route("/:id")
  .get(
    requireAuth,
    requireRole(["ADMIN", "SUPER_ADMIN"]),
    validate(HeroBannerIdParamsSchema, "params"),
    heroBannerController.getHeroBannerById.bind(heroBannerController),
  )
  .patch(
    requireAuth,
    requireRole(["ADMIN", "SUPER_ADMIN"]),
    validate(HeroBannerIdParamsSchema, "params"),
    validate(UpdateHeroBannerSchema),
    heroBannerController.updateHeroBanner.bind(heroBannerController),
  )
  .delete(
    requireAuth,
    requireRole(["ADMIN", "SUPER_ADMIN"]),
    validate(HeroBannerIdParamsSchema, "params"),
    heroBannerController.deleteHeroBanner.bind(heroBannerController),
  );

heroBannerRouter
  .route("/section/:pageSectionId")
  .get(
    requireAuth,
    requireRole(["ADMIN", "SUPER_ADMIN"]),
    validate(PageSectionIdParamsSchema, "params"),
    heroBannerController.getHeroBannerByPageSectionId.bind(heroBannerController),
  );

export { heroBannerRouter };
