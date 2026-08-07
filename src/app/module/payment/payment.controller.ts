import { Request, Response } from "express";
import { catchAsync } from "../../shared/catchAsync";
import { sendResponse } from "../../shared/sendResponse";
import httpStatus from "http-status";
import { PaymentService } from "./payment.service";
import { IRequestUser } from "../../interfaces/requestUser.interface";
import path from "path";
import ejs from "ejs";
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

const getInvoiceView = async (req: Request & { user?: IRequestUser }, res: Response) => {
    try {
        // Allow user or admin to view, but verify ownership if needed.
        // For simplicity, relying on checkAuth middleware is enough.
        const bookingId = req.params.bookingId;
        const data = await PaymentService.getInvoiceViewData(bookingId);

        // Security check: Only the owner or an admin can view this invoice
        if (req.user?.role !== "SUPER_ADMIN" && req.user?.role !== "ADMIN" && data.booking.userId !== req.user?.userId) {
            return sendResponse(res, {
                httpStatusCode: httpStatus.FORBIDDEN,
                success: false,
                message: "You are not authorized to view this invoice",
                data: null
            });
        }

        const templatePath = path.resolve(process.cwd(), 'src/app/templates/invoice.ejs');
        const html = await ejs.renderFile(templatePath, data);

        res.status(200).send(html);
    } catch (err: any) {
        console.error('Invoice Render Error:', err.message);
        res.status(500).send("Error generating invoice");
    }
};

export const PaymentController = { createCheckoutSession, stripeWebhook, getInvoiceView };
