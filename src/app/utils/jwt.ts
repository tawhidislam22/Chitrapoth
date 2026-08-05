import jwt from "jsonwebtoken";
import { envVars } from "../config/env";

export const generateAccessToken = (payload: object) => {
    return jwt.sign(payload, envVars.JWT_ACCESS_SECRET, {
        expiresIn: envVars.JWT_ACCESS_EXPIRES_IN as any,
    });
};

export const generateRefreshToken = (payload: object) => {
    return jwt.sign(payload, envVars.JWT_REFRESH_SECRET, {
        expiresIn: envVars.JWT_REFRESH_EXPIRES_IN as any,
    });
};

export const verifyAccessToken = (token: string) => {
    return jwt.verify(token, envVars.JWT_ACCESS_SECRET);
};

export const verifyRefreshToken = (token: string) => {
    return jwt.verify(token, envVars.JWT_REFRESH_SECRET);
};