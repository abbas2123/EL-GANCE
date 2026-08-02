import jwt from "jsonwebtoken";
import type {
  IJwtTokenService,
  JwtPayload,
  TokenPair,
} from "../../repositories/IJwtTokenService.js";
import { AppError } from "../../../../errors/AppError.js";

export class JwtTokenService implements IJwtTokenService {
  private readonly accessSecret: string;
  private readonly refreshSecret: string;
  private readonly accessExpiresIn: string;
  private readonly refreshExpiresIn: string;

  constructor() {
    this.accessSecret = process.env.JWT_ACCESS_SECRET ?? "default_access_secret_elegance_key_2026";
    this.refreshSecret = process.env.JWT_REFRESH_SECRET ?? "default_refresh_secret_elegance_key_2026";
    this.accessExpiresIn = process.env.JWT_ACCESS_EXPIRES_IN ?? "15m";
    this.refreshExpiresIn = process.env.JWT_REFRESH_EXPIRES_IN ?? "7d";
  }

  generateAccessToken(payload: JwtPayload): string {
    return jwt.sign(payload, this.accessSecret, {
      expiresIn: this.accessExpiresIn as jwt.SignOptions["expiresIn"],
    });
  }

  generateRefreshToken(payload: JwtPayload): string {
    return jwt.sign(payload, this.refreshSecret, {
      expiresIn: this.refreshExpiresIn as jwt.SignOptions["expiresIn"],
    });
  }

  generateTokenPair(payload: JwtPayload): TokenPair {
    return {
      accessToken: this.generateAccessToken(payload),
      refreshToken: this.generateRefreshToken(payload),
    };
  }

  verifyAccessToken(token: string): JwtPayload {
    try {
      const decoded = jwt.verify(token, this.accessSecret) as JwtPayload;
      return {
        userId: decoded.userId,
        email: decoded.email,
        role: decoded.role,
      };
    } catch (err) {
      throw new AppError(401, "Invalid or expired access token");
    }
  }

  verifyRefreshToken(token: string): JwtPayload {
    try {
      const decoded = jwt.verify(token, this.refreshSecret) as JwtPayload;
      return {
        userId: decoded.userId,
        email: decoded.email,
        role: decoded.role,
      };
    } catch (err) {
      throw new AppError(401, "Invalid or expired refresh token");
    }
  }
}
