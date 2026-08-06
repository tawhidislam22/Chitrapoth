import { Router } from "express";
import { UserController } from "./user.controller";
import { validateRequest } from "../../middleware/validateRequest";
import { UserValidation } from "./user.validation";

import { checkAuth } from "../../middleware/checkAuth";

const router = Router();

router.get("/me/dashboard", checkAuth(), UserController.getDashboardStats);
router.get("/me/bookings", checkAuth(), UserController.getMyBookings);
router.get("/", UserController.getUsers);
router.get("/:id", UserController.getUserById);
router.patch("/:id", validateRequest(UserValidation.updateUserSchema), UserController.updateUser);
router.delete("/:id", UserController.deleteUser);

export const UserRoutes = router;