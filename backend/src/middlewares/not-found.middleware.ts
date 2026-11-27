import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/app-error";

export const notFoundMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  next(
    new AppError(
      `Route not found: ${req.originalUrl}`,
      404,
      "NOT_FOUND"
    )
  );
};