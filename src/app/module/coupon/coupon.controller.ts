import { Request, Response } from "express";
import { catchAsync } from "../../shared/catchAsync";
import { sendResponse } from "../../shared/sendResponse";
import httpStatus from "http-status";
import { CouponService } from "./coupon.service";

const validateCoupon = catchAsync(async (req: Request, res: Response) => {
    const { code } = req.body;
    const result = await CouponService.validateCoupon(code);
    sendResponse(res, {
        httpStatusCode: httpStatus.OK,
        success: true,
        message: "Coupon validated successfully",
        data: result,
    });
});

export const CouponController = { validateCoupon };
