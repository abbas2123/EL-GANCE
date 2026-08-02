import type { Request, Response, NextFunction } from "express";
import { AppError } from "../errors/AppError.js";

// Global error handler middleware — must have 4 params for Express to treat it as error middleware
export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  // Known operational error
  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      success: false,
      message: err.message,
    });
    return;
  }

  // Mongoose duplicate key error (e.g., duplicate email)
  if (
    typeof err === "object" &&
    err !== null &&
    "code" in err &&
    (err as { code: unknown }).code === 11000
  ) {
    res.status(409).json({
      success: false,
      message: "This email is already registered.",
    });
    return;
  }

  // Unknown / unexpected errors
  console.error("Unhandled error:", err);
  res.status(500).json({
    success: false,
    message: "An unexpected error occurred. Please try again.",
  });
}
