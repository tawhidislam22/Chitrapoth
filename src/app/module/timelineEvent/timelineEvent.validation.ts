import { z } from "zod";

const createTimelineEventSchema = z.object({
    timeLabel: z.string({ required_error: "Time Label is required" }),
    title: z.string({ required_error: "Title is required" }),
    description: z.string({ required_error: "Description is required" }),
    orderIndex: z.number({ required_error: "Order Index is required" }),
    itineraryId: z.string({ required_error: "Itinerary ID is required" }),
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
