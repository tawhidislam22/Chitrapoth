import { Router } from "express";
import { AuthController } from "./auth.controller";
import { validateRequest } from "../../middleware/validateRequest";
import { AuthValidation } from "./auth.validation";
import { checkAuth } from "../../middleware/checkAuth";

const router = Router();

router.post("/register", validateRequest(AuthValidation.registerUserSchema), AuthController.registerUser);
router.post("/login", validateRequest(AuthValidation.loginUserSchema), AuthController.loginUser);
router.post("/refresh-token", AuthController.refreshToken);
router.get("/me", checkAuth(), AuthController.getMe);
router.post("/change-password", checkAuth(), validateRequest(AuthValidation.changePasswordSchema), AuthController.changePassword);
router.post("/logout", checkAuth(), AuthController.logoutUser);
router.post("/verify-email", validateRequest(AuthValidation.verifyEmailSchema), AuthController.verifyEmail);
router.post("/forget-password", validateRequest(AuthValidation.forgetPasswordSchema), AuthController.forgetPassword);
router.post("/reset-password", validateRequest(AuthValidation.resetPasswordSchema), AuthController.resetPassword);
router.post("/resend-otp", validateRequest(AuthValidation.resendOtpSchema), AuthController.resendOtp);
router.get("/login/google", AuthController.googleLoginSuccess);

export const AuthRoutes = router;
