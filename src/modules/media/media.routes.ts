import { Router } from "express";
import { container } from "../../config/inversify.config";
import { TYPES } from "../../constants/types";
import type { IMediaController } from "./interfaces";
import asyncHandler from "express-async-handler";
import { requireAuth } from "../../shared/middlewares";
import { upload } from "../../config/multer.config";

const mediaRouter = Router();
const mediaController = container.get<IMediaController>(TYPES.MediaController);

mediaRouter.post(
  "/upload",
  requireAuth,
  upload.single("file"),
  asyncHandler(mediaController.uploadFile.bind(mediaController)),
);

mediaRouter.get("/", requireAuth, asyncHandler(mediaController.getAllMedia.bind(mediaController)));

mediaRouter
  .route("/:id")
  .get(requireAuth, asyncHandler(mediaController.getMediaById.bind(mediaController)))
  .delete(requireAuth, asyncHandler(mediaController.deleteMedia.bind(mediaController)))
  .patch(requireAuth, asyncHandler(mediaController.updateMetadata.bind(mediaController)));

export { mediaRouter };
