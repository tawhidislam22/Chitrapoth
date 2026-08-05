import { Router } from "express";
import { ItineraryController } from "./itinerary.controller";
import { validateRequest } from "../../middleware/validateRequest";
import { ItineraryValidation } from "./itinerary.validation";

const router = Router();

router.post("/", validateRequest(ItineraryValidation.createItinerarySchema), ItineraryController.createItinerary);
router.get("/", ItineraryController.getItineraries);
router.get("/:id", ItineraryController.getItineraryById);
router.patch("/:id", validateRequest(ItineraryValidation.updateItinerarySchema), ItineraryController.updateItinerary);
router.delete("/:id", ItineraryController.deleteItinerary);

export const ItineraryRoutes = router;
