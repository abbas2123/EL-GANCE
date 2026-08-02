import type { Request, Response, NextFunction } from "express";
import type { ZodSchema, ZodIssue } from "zod";
import { AppError } from "../errors/AppError.js";

export function validateDto(schema: ZodSchema) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      const formattedErrors = result.error.issues
        .map((issue: ZodIssue) => `${issue.path.join(".") || "field"}: ${issue.message}`)
        .join("; ");

      throw new AppError(400, `Validation Error: ${formattedErrors}`);
    }

    req.body = result.data;
    next();
  };
}
