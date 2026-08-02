import { Otp, type OtpPurpose } from "../entities/Otp.js";

export interface IOtpRepository {
  save(otp: Otp): Promise<void>;
  findByEmailAndPurpose(
    email: string,
    purpose: OtpPurpose,
  ): Promise<Otp | null>;
  deleteByEmailAndPurpose(email: string, purpose: OtpPurpose): Promise<void>;
}
