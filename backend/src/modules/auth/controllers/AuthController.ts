import type { Request, Response } from "express";
import { SignupUseCase } from "../usecases/SignupUseCase.js";
import { VerifyOtpUseCase } from "../usecases/VerifyOtpUseCase.js";
import { LoginUseCase } from "../usecases/LoginUseCase.js";

import { MongoUserRepository } from "../infrastructure/repositories/MongoUserRepository.js";
import { MongoPendingUserRepository } from "../infrastructure/repositories/MongoPendingUserRepository.js";
import { MongoOtpRepository } from "../infrastructure/repositories/MongoOtpRepository.js";
import { PasswordHasher } from "../infrastructure/repositories/HashPassword.js";
import { RandomOtpGenerator } from "../infrastructure/repositories/OtpGenerator.js";
import { EmailService } from "../infrastructure/email/NodemailerEmailService.js";
import { JwtTokenService } from "../infrastructure/repositories/JwtTokenService.js";

import type { SignupRequestDTO } from "../dtos/SignupRequestDTO.js";
import type { VerifyOtpRequestDTO } from "../dtos/VerifyOtpRequestDTO.js";
import type { LoginRequestDTO } from "../dtos/LoginRequestDTO.js";
import { AppError } from "../../../errors/AppError.js";

// Instantiating dependencies (Inversion of Control)
const userRepository = new MongoUserRepository();
const pendingUserRepository = new MongoPendingUserRepository();
const otpRepository = new MongoOtpRepository();
const passwordHasher = new PasswordHasher();
const otpGenerator = new RandomOtpGenerator();
const emailService = new EmailService();
const jwtTokenService = new JwtTokenService();

const signupUseCase = new SignupUseCase(
  userRepository,
  pendingUserRepository,
  otpRepository,
  passwordHasher,
  otpGenerator,
  emailService,
);

const verifyOtpUseCase = new VerifyOtpUseCase(
  userRepository,
  pendingUserRepository,
  otpRepository,
  passwordHasher,
  jwtTokenService,
);

const loginUseCase = new LoginUseCase(
  userRepository,
  passwordHasher,
  jwtTokenService,
);

export class AuthController {
  // POST /api/auth/signup
  async signup(req: Request, res: Response): Promise<void> {
    // req.body has been validated and sanitized by validateDto middleware
    const signupDto = req.body as SignupRequestDTO;
    const result = await signupUseCase.execute(signupDto);
    res.status(201).json(result);
  }

  // POST /api/auth/verify-otp
  async verifyOtp(req: Request, res: Response): Promise<void> {
    // req.body has been validated and sanitized by validateDto middleware
    const verifyOtpDto = req.body as VerifyOtpRequestDTO;
    const result = await verifyOtpUseCase.execute(verifyOtpDto);
    res.status(200).json(result);
  }

  // POST /api/auth/login
  async login(req: Request, res: Response): Promise<void> {
    // req.body has been validated and sanitized by validateDto middleware
    const loginDto = req.body as LoginRequestDTO;
    const result = await loginUseCase.execute(loginDto);
    res.status(200).json(result);
  }

  // GET /api/auth/me (Protected route verified by authenticate middleware)
  async me(req: Request, res: Response): Promise<void> {
    if (!req.user) {
      throw new AppError(401, "User session not found.");
    }

    const user = await userRepository.findByEmail(req.user.email);
    if (!user) {
      throw new AppError(404, "User profile not found.");
    }

    const userPersistence = user.toPersistence();
    res.status(200).json({
      success: true,
      user: {
        id: userPersistence.id,
        name: userPersistence.name,
        email: userPersistence.email,
        role: userPersistence.role,
        isVerified: userPersistence.isVerified,
        createdAt: userPersistence.createdAt,
      },
    });
  }
}
