import { z } from "zod";
import { MediaType } from "../../../generated/prisma/index.js";

const createMediaSchema = z.object({
    url: z.string().min(1, "URL is required"),
    type: z.nativeEnum(MediaType),
    altText: z.string().optional(),
    isHero: z.boolean().optional(),
    isParallax: z.boolean().optional(),
    locationId: z.string().min(1, "Location ID is required"),
});

const updateMediaSchema = z.object({
    url: z.string().optional(),
    type: z.nativeEnum(MediaType).optional(),
    altText: z.string().optional(),
    isHero: z.boolean().optional(),
    isParallax: z.boolean().optional(),
    locationId: z.string().optional(),
});

export const MediaValidation = {
    createMediaSchema,
    updateMediaSchema
}
