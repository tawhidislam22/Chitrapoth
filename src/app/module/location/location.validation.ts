import { z } from "zod";

const createLocationSchema = z.object({
    name: z.string({ required_error: "Name is required" }),
    slug: z.string({ required_error: "Slug is required" }),
    country: z.string({ required_error: "Country is required" }),
    description: z.string({ required_error: "Description is required" }),
    colorPalette: z.any().optional(),
});

const updateLocationSchema = z.object({
    name: z.string().optional(),
    slug: z.string().optional(),
    country: z.string().optional(),
    description: z.string().optional(),
    colorPalette: z.any().optional(),
});

export const LocationValidation = {
    createLocationSchema,
    updateLocationSchema
}
