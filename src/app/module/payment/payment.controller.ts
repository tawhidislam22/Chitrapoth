import { Request, Response } from "express";
import { catchAsync } from "../../shared/catchAsync";
import { sendResponse } from "../../shared/sendResponse";
import httpStatus from "http-status";
import { PaymentService } from "./payment.service";
import { IRequestUser } from "../../interfaces/requestUser.interface";

const createCheckoutSession = catchAsync(async (req: Request & { user?: IRequestUser }, res: Response) => {
    // Assuming auth middleware is used
    const userId = req.user?.userId;
    if (!userId) {
        return sendResponse(res, {
            httpStatusCode: httpStatus.UNAUTHORIZED,
            success: false,
            message: "Unauthorized",
            data: null
        });
    }

    const result = await PaymentService.createCheckoutSession(userId, req.body);
    sendResponse(res, {
        httpStatusCode: httpStatus.OK,
        success: true,
        message: "Checkout session created",
        data: result,
    });
});

const stripeWebhook = async (req: Request & { rawBody?: Buffer }, res: Response) => {
    const signature = req.headers['stripe-signature'] as string;
    
    try {
        await PaymentService.handleWebhook(req.rawBody!, signature);
        res.status(200).send({ received: true });
    } catch (err: any) {
        console.error('Webhook Error:', err.message);
        res.status(400).send(`Webhook Error: ${err.message}`);
    }
};

export const PaymentController = { createCheckoutSession, stripeWebhook };
