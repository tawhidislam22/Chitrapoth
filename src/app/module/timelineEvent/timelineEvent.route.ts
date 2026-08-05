import { Router } from "express";
import { TimelineEventController } from "./timelineEvent.controller";
import { validateRequest } from "../../middleware/validateRequest";
import { TimelineEventValidation } from "./timelineEvent.validation";

const router = Router();

router.post("/", validateRequest(TimelineEventValidation.createTimelineEventSchema), TimelineEventController.createTimelineEvent);
router.get("/", TimelineEventController.getTimelineEvents);
router.get("/:id", TimelineEventController.getTimelineEventById);
router.patch("/:id", validateRequest(TimelineEventValidation.updateTimelineEventSchema), TimelineEventController.updateTimelineEvent);
router.delete("/:id", TimelineEventController.deleteTimelineEvent);

export const TimelineEventRoutes = router;
