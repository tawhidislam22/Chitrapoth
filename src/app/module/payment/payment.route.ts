import { Router } from "express";
import { PaymentController } from "./payment.controller";
import { checkAuth } from "../../middleware/checkAuth";

const router = Router();
router.post("/create-checkout-session", checkAuth(), PaymentController.createCheckoutSession);
router.post("/webhook", PaymentController.stripeWebhook);

export const PaymentRoutes = router;
