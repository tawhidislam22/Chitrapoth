import { z } from "zod";

const createItinerarySchema = z.object({
    title: z.string().min(1, "Title is required"),
    description: z.string().optional(),
    locationId: z.string().min(1, "Location ID is required"),
    authorId: z.string().min(1, "Author ID is required"),
});

const updateItinerarySchema = z.object({
    title: z.string().optional(),
    description: z.string().optional(),
    locationId: z.string().optional(),
    authorId: z.string().optional(),
});

export const ItineraryValidation = {
    createItinerarySchema,
    updateItinerarySchema
}
