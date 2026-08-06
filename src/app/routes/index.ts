import { Router } from "express";
import { AuthRoutes } from "../module/auth/auth.route";
import { UserRoutes } from "../module/user/user.route";
import { LocationRoutes } from "../module/location/location.route";
import { MediaRoutes } from "../module/media/media.route";
import { ItineraryRoutes } from "../module/itinerary/itinerary.route";
import { TimelineEventRoutes } from "../module/timelineEvent/timelineEvent.route";
import { PaymentRoutes } from "../module/payment/payment.route";
import { CouponRoutes } from "../module/coupon/coupon.route";

const router = Router();

router.use("/auth", AuthRoutes);
router.use("/users", UserRoutes);
router.use("/locations", LocationRoutes);
router.use("/media", MediaRoutes);
router.use("/itineraries", ItineraryRoutes);
router.use("/timeline-events", TimelineEventRoutes);
router.use("/payments", PaymentRoutes);
router.use("/coupons", CouponRoutes);

export const IndexRoutes = router;