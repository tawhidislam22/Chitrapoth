import status from "http-status";
import AppError from "../../errorHelpers/AppError";
import { auth } from "../../lib/auth";
import { prisma } from "../../lib/prisma";
import { IRegisterUserPayload, ILoginUserPayload, IChangePasswordPayload, IVerifyEmailPayload, IForgetPasswordPayload, IResetPasswordPayload, IResendOtpPayload } from "./auth.interface";
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from "../../utils/jwt";

const registerUser = async (payload: IRegisterUserPayload) => {
    const { name, email, password } = payload;
    const data = await auth.api.signUpEmail({
        body: { name, email, password: password || "" }
    });

    if (!data || !data.user) {
        throw new AppError(status.INTERNAL_SERVER_ERROR, "User registration failed");
    }

    const jwtPayload = { userId: data.user.id, email: data.user.email };
    const accessToken = generateAccessToken(jwtPayload);
    const refreshToken = generateRefreshToken(jwtPayload);

    return { ...data, accessToken, refreshToken };
}

const loginUser = async (payload: ILoginUserPayload) => {
    const { email, password } = payload;
    const data = await auth.api.signInEmail({
        body: { email, password: password || "" }
    });
    
    if (!data || !data.user) {
        throw new AppError(status.UNAUTHORIZED, "Invalid credentials");
    }

    const jwtPayload = { userId: data.user.id, email: data.user.email };
    const accessToken = generateAccessToken(jwtPayload);
    const refreshToken = generateRefreshToken(jwtPayload);

    return { ...data, accessToken, refreshToken };
}

const refreshTokens = async (token: string) => {
    let decoded;
    try {
        decoded = verifyRefreshToken(token) as any;
    } catch (error) {
        throw new AppError(status.UNAUTHORIZED, "Invalid refresh token");
    }

    const user = await prisma.user.findUnique({ where: { id: decoded.userId } });
    if (!user) {
        throw new AppError(status.UNAUTHORIZED, "User not found");
    }

    const jwtPayload = { userId: user.id, email: user.email };
    const accessToken = generateAccessToken(jwtPayload);
    // Optionally rotate the refresh token
    const refreshToken = generateRefreshToken(jwtPayload);

    return { accessToken, refreshToken };
}

const getMe = async (userId: string) => {
    const user = await prisma.user.findUnique({
        where: { id: userId },
        include: { itineraries: true }
    });

    if (!user) {
        throw new AppError(status.NOT_FOUND, "User not found");
    }

    return user;
}

const changePassword = async (payload: IChangePasswordPayload, sessionToken: string) => {
    const { currentPassword, newPassword } = payload;
    const result = await auth.api.changePassword({
        body: { currentPassword, newPassword },
        headers: new Headers({ Authorization: `Bearer ${sessionToken}` })
    });

    return result;
}

const logoutUser = async (sessionToken: string) => {
    const result = await auth.api.signOut({
        headers: new Headers({ Authorization: `Bearer ${sessionToken}` })
    });
    return result;
}

const verifyEmail = async (payload: IVerifyEmailPayload) => {
    const result = await auth.api.verifyEmailOTP({
        body: { email: payload.email, otp: payload.otp }
    });

    if (result && result.status && result.user) {
        if (!result.user.emailVerified) {
            await prisma.user.update({
                where: { id: result.user.id },
                data: { emailVerified: true }
            });
        }
        
        const jwtPayload = { userId: result.user.id, email: result.user.email };
        const accessToken = generateAccessToken(jwtPayload);
        const refreshToken = generateRefreshToken(jwtPayload);
        
        return { ...result, accessToken, refreshToken };
    }
    
    return result;
}

const forgetPassword = async (payload: IForgetPasswordPayload) => {
    const user = await prisma.user.findUnique({ where: { email: payload.email } });
    if (!user) throw new AppError(status.NOT_FOUND, "User not found");

    await auth.api.requestPasswordResetEmailOTP({
        body: { email: payload.email }
    });
    return { message: "Password reset OTP sent to email." };
}

const resetPassword = async (payload: IResetPasswordPayload) => {
    const user = await prisma.user.findUnique({ where: { email: payload.email } });
    if (!user) throw new AppError(status.NOT_FOUND, "User not found");

    const result = await auth.api.resetPasswordEmailOTP({
        body: { email: payload.email, otp: payload.otp, password: payload.newPassword }
    });
    return result;
}

const googleLoginSuccess = async (cookies: any) => {
    const rawSessionToken = cookies["better-auth.session_token"] || cookies["__Secure-better-auth.session_token"];
    
    if (!rawSessionToken) {
        throw new AppError(status.UNAUTHORIZED, "Session token not found in cookies");
    }

    // Better-auth stores cookies as "token.signature" — only the token part is in the DB
    const sessionToken = rawSessionToken.includes('.') ? rawSessionToken.split('.')[0] : rawSessionToken;
    
    const sessionRecord = await prisma.session.findFirst({
        where: { token: sessionToken },
        include: { user: true }
    });
    
    if (!sessionRecord) {
        throw new AppError(status.UNAUTHORIZED, "Invalid session");
    }
    
    if (sessionRecord.expiresAt < new Date()) {
        throw new AppError(status.UNAUTHORIZED, "Session expired");
    }
    
    const session = sessionRecord;
    
    const jwtPayload = { userId: session.user.id, email: session.user.email };
    const accessToken = generateAccessToken(jwtPayload);
    const refreshToken = generateRefreshToken(jwtPayload);

    return { session, accessToken, refreshToken };
}

const resendOtp = async (payload: IResendOtpPayload) => {
    const user = await prisma.user.findUnique({ where: { email: payload.email } });
    if (!user) throw new AppError(status.NOT_FOUND, "User not found");

    const result = await auth.api.sendVerificationOTP({
        body: { email: payload.email, type: payload.type || "email-verification" }
    });
    
    return { message: "OTP resent successfully" };
}

export const AuthService = {
    registerUser,
    loginUser,
    refreshTokens,
    getMe,
    changePassword,
    logoutUser,
    verifyEmail,
    forgetPassword,
    resetPassword,
    googleLoginSuccess,
    resendOtp
}
