import { Router } from "express";
import { MediaController } from "./media.controller";

const router = Router();

router.post("/", MediaController.createMedia);
router.get("/", MediaController.getMedia);
router.get("/:id", MediaController.getMediaById);
router.patch("/:id", MediaController.updateMedia);
router.delete("/:id", MediaController.deleteMedia);

export const MediaRoutes = router;
