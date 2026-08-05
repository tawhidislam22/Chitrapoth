import { Router } from "express";
import { LocationController } from "./location.controller";
import { validateRequest } from "../../middleware/validateRequest";
import { LocationValidation } from "./location.validation";

const router = Router();

router.post("/", validateRequest(LocationValidation.createLocationSchema), LocationController.createLocation);
router.get("/", LocationController.getLocations);
router.get("/:id", LocationController.getLocationById);
router.patch("/:id", validateRequest(LocationValidation.updateLocationSchema), LocationController.updateLocation);
router.delete("/:id", LocationController.deleteLocation);

export const LocationRoutes = router;
