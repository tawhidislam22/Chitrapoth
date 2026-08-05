import jwt from "jsonwebtoken";
import { envVars } from "../config/env";

export const generateAccessToken = (payload: object) => {
    return jwt.sign(payload, envVars.ACCESS_TOKEN_SECRET, {
        expiresIn: envVars.ACCESS_TOKEN_EXPIRES_IN as any,
    });
};

export const generateRefreshToken = (payload: object) => {
    return jwt.sign(payload, envVars.REFRESH_TOKEN_SECRET, {
        expiresIn: envVars.REFRESH_TOKEN_EXPIRES_IN as any,
    });
};

export const verifyAccessToken = (token: string) => {
    return jwt.verify(token, envVars.ACCESS_TOKEN_SECRET);
};

export const verifyRefreshToken = (token: string) => {
    return jwt.verify(token, envVars.REFRESH_TOKEN_SECRET);
};