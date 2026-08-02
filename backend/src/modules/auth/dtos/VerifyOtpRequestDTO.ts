import { z } from "zod";

export const VerifyOtpRequestSchema = z.object({
  email: z
    .string()
    .email("Invalid email address format")
    .trim()
    .toLowerCase(),

  otp: z
    .string()
    .length(4, "OTP code must be exactly 4 digits")
    .trim(),
});

export type VerifyOtpRequestDTO = z.infer<typeof VerifyOtpRequestSchema>;
