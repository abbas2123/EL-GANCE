import type { IUserRepository } from "../repositories/IUserRepository.js";
import type { IPendingUser } from "../repositories/IPendingUserRepository.js";
import type { IOtpRepository } from "../repositories/IOtpRepository.js";
import type { IPasswordHasher } from "../repositories/IPasswordHasher.js";
import type { IJwtTokenService } from "../repositories/IJwtTokenService.js";
import { User } from "../entities/User.js";
import type { VerifyOtpRequestDTO } from "../dtos/VerifyOtpRequestDTO.js";
import { AppError } from "../../../errors/AppError.js";

export class VerifyOtpUseCase {
  constructor(
    private userRepository: IUserRepository,
    private pendingUserRepository: IPendingUser,
    private otpRepository: IOtpRepository,
    private passwordHasher: IPasswordHasher,
    private jwtTokenService: IJwtTokenService,
  ) {}

  async execute(dto: VerifyOtpRequestDTO) {
    const email = dto.email.trim().toLowerCase();

    // 1. Find PendingUser
    const pendingUser = await this.pendingUserRepository.findByEmail(email);
    if (!pendingUser) {
      throw new AppError(404, "Pending registration not found or expired. Please sign up again.");
    }

    if (pendingUser.isExpired()) {
      await this.pendingUserRepository.deleteByEmail(email);
      await this.otpRepository.deleteByEmailAndPurpose(email, "SIGNUP");
      throw new AppError(400, "Registration session expired. Please sign up again.");
    }

    // 2. Find OTP record
    const otpRecord = await this.otpRepository.findByEmailAndPurpose(email, "SIGNUP");
    if (!otpRecord) {
      throw new AppError(404, "OTP code not found or expired. Please request a new code.");
    }

    if (otpRecord.isExpired()) {
      await this.otpRepository.deleteByEmailAndPurpose(email, "SIGNUP");
      throw new AppError(400, "OTP code has expired. Please sign up again.");
    }

    if (otpRecord.hasExceededAttempts(5)) {
      await this.pendingUserRepository.deleteByEmail(email);
      await this.otpRepository.deleteByEmailAndPurpose(email, "SIGNUP");
      throw new AppError(429, "Too many failed attempts. Registration session cleared. Please sign up again.");
    }

    // 3. Verify OTP code with passwordHasher
    const isValidOtp = await this.passwordHasher.compare(dto.otp, otpRecord.getHashedOtp());
    if (!isValidOtp) {
      otpRecord.incrementAttempts();
      await this.otpRepository.save(otpRecord);
      throw new AppError(400, "Invalid OTP verification code.");
    }

    // 4. OTP is valid! Create permanent User entity
    const user = User.create({
      name: pendingUser.getName(),
      email: pendingUser.getEmail(),
      hashedPassword: pendingUser.toPersistence().hashedPassword,
    });

    // Save user to database
    await this.userRepository.save(user);

    // 5. Clean up pending records
    await this.pendingUserRepository.deleteByEmail(email);
    await this.otpRepository.deleteByEmailAndPurpose(email, "SIGNUP");

    // 6. Generate JWT token pair
    const userPersistence = user.toPersistence();
    const tokens = this.jwtTokenService.generateTokenPair({
      userId: userPersistence.id,
      email: userPersistence.email,
      role: userPersistence.role,
    });

    return {
      success: true,
      message: "Account verified and created successfully.",
      tokens,
      user: {
        id: userPersistence.id,
        name: userPersistence.name,
        email: userPersistence.email,
        role: userPersistence.role,
      },
    };
  }
}
