import { Request, Response } from "express";
import { catchAsync } from "../../shared/catchAsync";
import { AuthService } from "./auth.service";
import { sendResponse } from "../../shared/sendResponse";
import status from "http-status";
import { CookieUtils } from "../../utils/cookie";

const getSessionToken = (req: Request) => {
    return CookieUtils.getCookie(req, "better-auth.session_token") || req.headers.authorization?.split(" ")[1] || "";
}

const registerUser = catchAsync(async (req: Request, res: Response) => {
    const result = await AuthService.registerUser(req.body);
    
    if (result.token) {
        res.cookie('better-auth.session_token', result.token, { httpOnly: true, secure: true, sameSite: 'none' });
    }

    sendResponse(res, { httpStatusCode: status.CREATED, success: true, message: "User registered successfully", data: result });
});

const loginUser = catchAsync(async (req: Request, res: Response) => {
    const result = await AuthService.loginUser(req.body);

    if (result.token) {
        res.cookie('better-auth.session_token', result.token, { httpOnly: true, secure: true, sameSite: 'none' });
    }

    sendResponse(res, { httpStatusCode: status.OK, success: true, message: "User logged in successfully", data: result });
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
    const sessionToken = getSessionToken(req);
    const result = await AuthService.googleLoginSuccess(sessionToken);
    sendResponse(res, { httpStatusCode: status.OK, success: true, message: "Google login successful", data: result });
});

export const AuthController = {
    registerUser,
    loginUser,
    getMe,
    changePassword,
    logoutUser,
    verifyEmail,
    forgetPassword,
    resetPassword,
    googleLoginSuccess
}
