import { Router } from "express";
import { ItineraryController } from "./itinerary.controller";

const router = Router();

router.post("/", ItineraryController.createItinerary);
router.get("/", ItineraryController.getItineraries);
router.get("/:id", ItineraryController.getItineraryById);
router.patch("/:id", ItineraryController.updateItinerary);
router.delete("/:id", ItineraryController.deleteItinerary);

export const ItineraryRoutes = router;
