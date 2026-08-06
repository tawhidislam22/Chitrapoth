import { Router } from "express";
import { CouponController } from "./coupon.controller";

const router = Router();
router.post("/validate", CouponController.validateCoupon);
export const CouponRoutes = router;
