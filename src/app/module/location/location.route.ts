import { Router } from "express";
import { LocationController } from "./location.controller";

const router = Router();

router.post("/", LocationController.createLocation);
router.get("/", LocationController.getLocations);
router.get("/:id", LocationController.getLocationById);
router.patch("/:id", LocationController.updateLocation);
router.delete("/:id", LocationController.deleteLocation);

export const LocationRoutes = router;
