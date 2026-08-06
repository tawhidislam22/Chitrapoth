import { z } from "zod";

const createLocationSchema = z.object({
    name: z.string().min(1, "Name is required"),
    slug: z.string().min(1, "Slug is required"),
    country: z.string().min(1, "Country is required"),
    description: z.string().min(1, "Description is required"),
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
