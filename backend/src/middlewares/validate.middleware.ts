import { Request, Response, NextFunction } from "express";
import { ZodType } from "zod";
import { AppError, ErrorDetail } from "../utils/app-error";

export const validateMiddleware = (schema: ZodType) => {
  return (
    req: Request,
    res: Response,
    next: NextFunction
  ): void => {
    const result = schema.safeParse({
      body: req.body,
      params: req.params,
      query: req.query,
    });

    if (!result.success) {
      const details: ErrorDetail[] = result.error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      }));

      next(
        new AppError(
          "Request validation failed",
          400,
          "VALIDATION_ERROR",
          details
        )
      );

      return;
    }

    res.locals.validationData = result.data;

    next();
  };
};