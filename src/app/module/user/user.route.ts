import { Router } from "express";
import { UserController } from "./user.controller";
import { validateRequest } from "../../middleware/validateRequest";
import { UserValidation } from "./user.validation";

const router = Router();

router.get("/", UserController.getUsers);
router.get("/:id", UserController.getUserById);
router.patch("/:id", validateRequest(UserValidation.updateUserSchema), UserController.updateUser);
router.delete("/:id", UserController.deleteUser);

export const UserRoutes = router;