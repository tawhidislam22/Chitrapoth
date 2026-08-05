import { z } from "zod";

const registerUserSchema = z.object({
    name: z.string({ required_error: "Name is required" }),
    email: z.string({ required_error: "Email is required" }).email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters").optional(),
});

const loginUserSchema = z.object({
    email: z.string({ required_error: "Email is required" }).email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters").optional(),
});

const changePasswordSchema = z.object({
    currentPassword: z.string({ required_error: "Current password is required" }),
    newPassword: z.string({ required_error: "New password is required" }).min(6, "Password must be at least 6 characters"),
});

const verifyEmailSchema = z.object({
    email: z.string({ required_error: "Email is required" }).email("Invalid email address"),
    otp: z.string({ required_error: "OTP is required" }),
});

const forgetPasswordSchema = z.object({
    email: z.string({ required_error: "Email is required" }).email("Invalid email address"),
});

const resetPasswordSchema = z.object({
    email: z.string({ required_error: "Email is required" }).email("Invalid email address"),
    otp: z.string({ required_error: "OTP is required" }),
    newPassword: z.string({ required_error: "New password is required" }).min(6, "Password must be at least 6 characters"),
});

export const AuthValidation = {
    registerUserSchema,
    loginUserSchema,
    changePasswordSchema,
    verifyEmailSchema,
    forgetPasswordSchema,
    resetPasswordSchema
}
