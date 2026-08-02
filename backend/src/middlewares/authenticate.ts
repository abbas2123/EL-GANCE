import type { Request, Response, NextFunction } from "express";
import { JwtTokenService } from "../modules/auth/infrastructure/repositories/JwtTokenService.js";
import { AppError } from "../errors/AppError.js";
import type { JwtPayload } from "../modules/auth/repositories/IJwtTokenService.js";

// Extend Express Request typing globally
declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload;
    }
  }
}

const jwtService = new JwtTokenService();

export function authenticate(
  req: Request,
  _res: Response,
  next: NextFunction,
): void {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    throw new AppError(401, "Access denied. No authentication token provided.");
  }

  const token = authHeader.split(" ")[1];

  if (!token) {
    throw new AppError(401, "Access denied. Invalid token format.");
  }

  const decoded = jwtService.verifyAccessToken(token);
  req.user = decoded;
  next();
}
