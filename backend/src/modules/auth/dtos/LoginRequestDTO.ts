import { z } from "zod";

export const LoginRequestSchema = z.object({
  email: z
    .string()
    .email("Invalid email address format")
    .trim()
    .toLowerCase(),

  password: z
    .string()
    .min(1, "Password cannot be empty"),
});

export type LoginRequestDTO = z.infer<typeof LoginRequestSchema>;
