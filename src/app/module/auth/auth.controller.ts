import { Request, Response } from "express";
import { catchAsync } from "../../shared/catchAsync";
import { AuthService } from "./auth.service";
import { sendResponse } from "../../shared/sendResponse";
import status from "http-status";
import { CookieUtils } from "../../utils/cookie";
import AppError from "../../errorHelpers/AppError";

const getSessionToken = (req: Request) => {
    return CookieUtils.getCookie(req, "better-auth.session_token") || req.headers.authorization?.split(" ")[1] || "";
}

const getCookieOptions = () => ({
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" as const : "lax" as const
});

const registerUser = catchAsync(async (req: Request, res: Response) => {
    const result = await AuthService.registerUser(req.body);
    
    if (result.token) {
        res.cookie('better-auth.session_token', result.token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: process.env.NODE_ENV === "production" ? "none" : "lax" });
    }
    if (result.accessToken) {
        res.cookie('accessToken', result.accessToken, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: process.env.NODE_ENV === "production" ? "none" : "lax" });
    }
    if (result.refreshToken) {
        res.cookie('refreshToken', result.refreshToken, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: process.env.NODE_ENV === "production" ? "none" : "lax" });
    }

    sendResponse(res, { httpStatusCode: status.CREATED, success: true, message: "User registered successfully", data: result });
});

const loginUser = catchAsync(async (req: Request, res: Response) => {
    const result = await AuthService.loginUser(req.body);

    if (result.token) {
        res.cookie('better-auth.session_token', result.token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: process.env.NODE_ENV === "production" ? "none" : "lax" });
    }
    if (result.accessToken) {
        res.cookie('accessToken', result.accessToken, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: process.env.NODE_ENV === "production" ? "none" : "lax" });
    }
    if (result.refreshToken) {
        res.cookie('refreshToken', result.refreshToken, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: process.env.NODE_ENV === "production" ? "none" : "lax" });
    }

    sendResponse(res, { httpStatusCode: status.OK, success: true, message: "User logged in successfully", data: result });
});

const refreshToken = catchAsync(async (req: Request, res: Response) => {
    const token = CookieUtils.getCookie(req, "refreshToken") || req.body.refreshToken;
    if (!token) {
        throw new AppError(status.UNAUTHORIZED, "Refresh token not found");
    }

    const result = await AuthService.refreshTokens(token);
    
    res.cookie('accessToken', result.accessToken, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: process.env.NODE_ENV === "production" ? "none" : "lax" });
    res.cookie('refreshToken', result.refreshToken, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: process.env.NODE_ENV === "production" ? "none" : "lax" });

    sendResponse(res, { httpStatusCode: status.OK, success: true, message: "Tokens refreshed successfully", data: result });
});

const getMe = catchAsync(async (req: Request, res: Response) => {
    const userId = (req as any).user.userId;
    const result = await AuthService.getMe(userId);
    sendResponse(res, { httpStatusCode: status.OK, success: true, message: "User profile fetched successfully", data: result });
});

const changePassword = catchAsync(async (req: Request, res: Response) => {
    const sessionToken = getSessionToken(req);
    const result = await AuthService.changePassword(req.body, sessionToken);
    sendResponse(res, { httpStatusCode: status.OK, success: true, message: "Password changed successfully", data: result });
});

const logoutUser = catchAsync(async (req: Request, res: Response) => {
    const sessionToken = getSessionToken(req);
    const result = await AuthService.logoutUser(sessionToken);
    res.clearCookie('better-auth.session_token');
    res.clearCookie('accessToken');
    res.clearCookie('refreshToken');
    sendResponse(res, { httpStatusCode: status.OK, success: true, message: "Logged out successfully", data: result });
});

const verifyEmail = catchAsync(async (req: Request, res: Response) => {
    const result = await AuthService.verifyEmail(req.body);
    sendResponse(res, { httpStatusCode: status.OK, success: true, message: "Email verified successfully", data: result });
});

const forgetPassword = catchAsync(async (req: Request, res: Response) => {
    const result = await AuthService.forgetPassword(req.body);
    sendResponse(res, { httpStatusCode: status.OK, success: true, message: "Password reset email sent", data: result });
});

const resetPassword = catchAsync(async (req: Request, res: Response) => {
    const result = await AuthService.resetPassword(req.body);
    sendResponse(res, { httpStatusCode: status.OK, success: true, message: "Password reset successfully", data: result });
});

const googleLoginSuccess = catchAsync(async (req: Request, res: Response) => {
    console.log("=== GOOGLE LOGIN SUCCESS ===");
    console.log("Query:", req.query);
    console.log("Headers:", req.headers);
    console.log("Cookies:", req.cookies);

    if (req.query.error) {
        return sendResponse(res, { httpStatusCode: status.BAD_REQUEST, success: false, message: `Google login failed: ${req.query.error}`, data: null });
    }

    const result = await AuthService.googleLoginSuccess(req.cookies);
    
    if (result.accessToken) {
        res.cookie('accessToken', result.accessToken, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: process.env.NODE_ENV === "production" ? "none" : "lax" });
    }
    if (result.refreshToken) {
        res.cookie('refreshToken', result.refreshToken, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: process.env.NODE_ENV === "production" ? "none" : "lax" });
    }

    // Redirect the user to the frontend after successful OAuth login
    res.redirect(process.env.FRONTEND_URL || "http://localhost:3000");
});

export const AuthController = {
    registerUser,
    loginUser,
    refreshToken,
    getMe,
    changePassword,
    logoutUser,
    verifyEmail,
    forgetPassword,
    resetPassword,
    googleLoginSuccess
}
