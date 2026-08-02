import { Router } from "express";
import { AuthController } from "../controllers/AuthController.js";
import { validateDto } from "../../../middlewares/validateDto.js";
import { authenticate } from "../../../middlewares/authenticate.js";
import { asyncHandler } from "../../../middlewares/asyncHandler.js";

import { SignupRequestSchema } from "../dtos/SignupRequestDTO.js";
import { VerifyOtpRequestSchema } from "../dtos/VerifyOtpRequestDTO.js";
import { LoginRequestSchema } from "../dtos/LoginRequestDTO.js";

const router = Router();
const authController = new AuthController();

// POST /api/auth/signup - DTO validated -> Controller -> SignupUseCase
router.post(
  "/signup",
  validateDto(SignupRequestSchema),
  asyncHandler((req, res) => authController.signup(req, res)),
);

// POST /api/auth/verify-otp - DTO validated -> Controller -> VerifyOtpUseCase
router.post(
  "/verify-otp",
  validateDto(VerifyOtpRequestSchema),
  asyncHandler((req, res) => authController.verifyOtp(req, res)),
);

// POST /api/auth/login - DTO validated -> Controller -> LoginUseCase
router.post(
  "/login",
  validateDto(LoginRequestSchema),
  asyncHandler((req, res) => authController.login(req, res)),
);

// GET /api/auth/me - Authenticated route -> Controller
router.get(
  "/me",
  authenticate,
  asyncHandler((req, res) => authController.me(req, res)),
);

export default router;
