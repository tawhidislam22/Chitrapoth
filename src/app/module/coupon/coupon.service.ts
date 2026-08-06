import { prisma } from "../../lib/prisma";
import AppError from "../../errorHelpers/AppError";
import httpStatus from "http-status";

const validateCoupon = async (code: string) => {
    const coupon = await prisma.coupon.findUnique({ where: { code } });
    if (!coupon || !coupon.isActive) {
        throw new AppError(httpStatus.BAD_REQUEST, "Invalid or expired coupon");
    }
    return coupon;
};

export const CouponService = { validateCoupon };
