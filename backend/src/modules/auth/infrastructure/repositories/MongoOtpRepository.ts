import type { IOtpRepository } from "../../repositories/IOtpRepository.js";
import { Otp, type OtpPurpose } from "../../entities/Otp.js";
import { OtpModel } from "../database/OtpModel.js";

export class MongoOtpRepository implements IOtpRepository {
  async save(otp: Otp): Promise<void> {
    const data = otp.toPersistence();
    await OtpModel.create(data);
  }

  async findByEmailAndPurpose(
    email: string,
    purpose: OtpPurpose,
  ): Promise<Otp | null> {
    const document = await OtpModel.findOne({ email, purpose });

    if (!document) return null;

    return Otp.fromPersistence({
      email: document.email,
      hashedOtp: document.hashedOtp,
      purpose: document.purpose as OtpPurpose,
      expiresAt: document.expiresAt,
      attempts: document.attempts,
    });
  }

  async deleteByEmailAndPurpose(
    email: string,
    purpose: OtpPurpose,
  ): Promise<void> {
    await OtpModel.deleteMany({ email, purpose });
  }
}
