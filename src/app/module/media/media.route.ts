import { Router } from "express";
import { MediaController } from "./media.controller";
import { validateRequest } from "../../middleware/validateRequest";
import { MediaValidation } from "./media.validation";

const router = Router();

router.post("/", validateRequest(MediaValidation.createMediaSchema), MediaController.createMedia);
router.get("/", MediaController.getMedia);
router.get("/:id", MediaController.getMediaById);
router.patch("/:id", validateRequest(MediaValidation.updateMediaSchema), MediaController.updateMedia);
router.delete("/:id", MediaController.deleteMedia);

export const MediaRoutes = router;
