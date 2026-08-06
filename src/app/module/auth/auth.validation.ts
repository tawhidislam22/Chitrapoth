import { z } from "zod";

const registerUserSchema = z.object({
    name: z.string().min(1, "Name is required"),
    email: z.string().min(1, "Email is required").email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters").optional(),
});

const loginUserSchema = z.object({
    email: z.string().min(1, "Email is required").email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters").optional(),
});

const changePasswordSchema = z.object({
    currentPassword: z.string().min(1, "Current password is required"),
    newPassword: z.string().min(1, "New password is required").min(6, "Password must be at least 6 characters"),
});

const verifyEmailSchema = z.object({
    email: z.string().min(1, "Email is required").email("Invalid email address"),
    otp: z.string().min(1, "OTP is required"),
});

const forgetPasswordSchema = z.object({
    email: z.string().min(1, "Email is required").email("Invalid email address"),
});

const resetPasswordSchema = z.object({
    email: z.string().min(1, "Email is required").email("Invalid email address"),
    otp: z.string().min(1, "OTP is required"),
    newPassword: z.string().min(1, "New password is required").min(6, "Password must be at least 6 characters"),
});

const resendOtpSchema = z.object({
    email: z.string().min(1, "Email is required").email("Invalid email address"),
    type: z.enum(["email-verification", "forget-password", "sign-in"]).optional(),
});

export const AuthValidation = {
    registerUserSchema,
    loginUserSchema,
    changePasswordSchema,
    verifyEmailSchema,
    forgetPasswordSchema,
    resetPasswordSchema,
    resendOtpSchema
}
