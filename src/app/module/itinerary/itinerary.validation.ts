import { z } from "zod";

const createItinerarySchema = z.object({
    title: z.string({ required_error: "Title is required" }),
    description: z.string().optional(),
    locationId: z.string({ required_error: "Location ID is required" }),
    authorId: z.string({ required_error: "Author ID is required" }),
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
