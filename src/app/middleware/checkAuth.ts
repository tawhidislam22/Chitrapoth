import { NextFunction, Request, Response } from "express";
import status from "http-status";
import AppError from "../errorHelpers/AppError";
import { prisma } from "../lib/prisma";
import { CookieUtils } from "../utils/cookie";

export const checkAuth = () => async (req: Request, res: Response, next: NextFunction) => {
    try {
        const sessionToken = CookieUtils.getCookie(req, "better-auth.session_token") || req.headers.authorization?.split(" ")[1];
        if (!sessionToken) {
            throw new AppError(status.UNAUTHORIZED, 'Unauthorized access! No session token provided.');
        }

        const sessionExists = await prisma.session.findFirst({
            where: { token: sessionToken, expiresAt: { gt: new Date() } },
            include: { user: true }
        });

        if (!sessionExists || !sessionExists.user) {
             throw new AppError(status.UNAUTHORIZED, 'Unauthorized access! Invalid session.');
        }

        // @ts-ignore
        req.user = { userId: sessionExists.user.id, email: sessionExists.user.email };
        next();
    } catch (error: any) {
        next(error);
    }
};