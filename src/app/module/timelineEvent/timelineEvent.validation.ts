import { z } from "zod";

const createTimelineEventSchema = z.object({
    timeLabel: z.string().min(1, "Time Label is required"),
    title: z.string().min(1, "Title is required"),
    description: z.string().min(1, "Description is required"),
    orderIndex: z.number(),
    itineraryId: z.string().min(1, "Itinerary ID is required"),
});

const updateTimelineEventSchema = z.object({
    timeLabel: z.string().optional(),
    title: z.string().optional(),
    description: z.string().optional(),
    orderIndex: z.number().optional(),
    itineraryId: z.string().optional(),
});

export const TimelineEventValidation = {
    createTimelineEventSchema,
    updateTimelineEventSchema
}
