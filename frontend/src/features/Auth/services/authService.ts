import { publicApi } from "@/services/api";

interface AuthResponse {
  success: boolean;
  message?: string;
  tokens?: {
    accessToken?: string;
    refreshToken?: string;
  };
  user?: {
    id?: string;
    name?: string;
    email?: string;
    role?: string;
  };
}

export const authService = {
  login: (payload: { email: string; password: string }) =>
    publicApi.post<AuthResponse>("/auth/login", payload),

  signup: (payload: { name: string; email: string; password: string }) =>
    publicApi.post<AuthResponse>("/auth/signup", payload),

  verifyOtp: (payload: { email: string; otp: string }) =>
    publicApi.post<AuthResponse>("/auth/verify-otp", payload),
};
