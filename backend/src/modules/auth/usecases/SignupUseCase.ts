import type { IUserRepository } from "../repositories/IUserRepository.js";
import type { IEmailService } from "../repositories/IEmailService.js";
import type { IPasswordHasher } from "../repositories/IPasswordHasher.js";
import type { IPendingUser } from "../repositories/IPendingUserRepository.js";
import type { IOtpGenerator } from "../repositories/IOtpGenerator.js";
import type { IOtpRepository } from "../repositories/IOtpRepository.js";
import { PendingUser } from "../entities/PendingUser.js";
import { Otp } from "../entities/Otp.js";
import type { SignupRequestDTO } from "../dtos/SignupRequestDTO.js";
import { AppError } from "../../../errors/AppError.js";

export class SignupUseCase {
  constructor(
    private userRepository: IUserRepository,
    private pendingUserRepository: IPendingUser,
    private otpRepository: IOtpRepository,
    private passwordHasher: IPasswordHasher,
    private otpGenerator: IOtpGenerator,
    private emailService: IEmailService,
  ) {}

  async execute(dto: SignupRequestDTO) {
    const email = dto.email.trim().toLowerCase();
    const existingUser = await this.userRepository.findByEmail(email);

    if (existingUser) {
      throw new AppError(409, "A user with this email already exists.");
    }

    const existingPendingUser = await this.pendingUserRepository.findByEmail(email);

    if (existingPendingUser) {
      await this.pendingUserRepository.deleteByEmail(email);
      await this.otpRepository.deleteByEmailAndPurpose(email, "SIGNUP");
    }

    const hashedPassword = await this.passwordHasher.hash(dto.password);
    const pendingUser = PendingUser.create({
      name: dto.name,
      email,
      hashedPassword,
    });

    const otp = this.otpGenerator.generate(4);
    const hashedOtp = await this.passwordHasher.hash(otp);
    const otpEntity = Otp.create({
      email,
      hashedOtp,
      purpose: "SIGNUP",
    });

    await this.otpRepository.save(otpEntity);
    await this.emailService.sendEmail({
      to: email,
      subject: "Verify your ELÉGANCE Account",
      otp,
    });
    await this.pendingUserRepository.save(pendingUser);

    return {
      success: true,
      message: "Signup successful. Verification OTP sent to your email.",
    };
  }
}
