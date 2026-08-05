import { Router } from "express";
import { UserRoutes } from "../module/user/user.route";
import { LocationRoutes } from "../module/location/location.route";
import { MediaRoutes } from "../module/media/media.route";
import { ItineraryRoutes } from "../module/itinerary/itinerary.route";
import { TimelineEventRoutes } from "../module/timelineEvent/timelineEvent.route";

const router = Router();

router.use("/users", UserRoutes);
router.use("/locations", LocationRoutes);
router.use("/media", MediaRoutes);
router.use("/itineraries", ItineraryRoutes);
router.use("/timeline-events", TimelineEventRoutes);

export const IndexRoutes = router;