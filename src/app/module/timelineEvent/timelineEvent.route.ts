import { Router } from "express";
import { TimelineEventController } from "./timelineEvent.controller";

const router = Router();

router.post("/", TimelineEventController.createTimelineEvent);
router.get("/", TimelineEventController.getTimelineEvents);
router.get("/:id", TimelineEventController.getTimelineEventById);
router.patch("/:id", TimelineEventController.updateTimelineEvent);
router.delete("/:id", TimelineEventController.deleteTimelineEvent);

export const TimelineEventRoutes = router;
