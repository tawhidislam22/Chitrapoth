import { z } from "zod";

const updateUserSchema = z.object({
    name: z.string().optional(),
    image: z.string().optional(),
});

export const UserValidation = {
    updateUserSchema
}
